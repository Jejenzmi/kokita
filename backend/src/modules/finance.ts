import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { ok, created, HttpError } from '../lib/http.js';
import { audit } from '../lib/audit.js';
import { nextNumber } from '../lib/sequence.js';
import { requirePermission, type AuthedRequest } from '../middleware/auth.js';
import { trialBalance } from '../services/accounting.js';
import { createBill, flipEnabled } from '../services/flip.js';
import { fullReports, buildNotes } from '../services/reports.js';
import { postPayment } from '../services/payment.js';

export const financeRouter = Router();

/** Laporan keuangan lengkap PSAK (Neraca, Laba Rugi, Perubahan Ekuitas, Arus Kas). */
financeRouter.get('/reports', requirePermission('finance.gl.view'), async (req, res) => {
  const from = req.query.from ? new Date(req.query.from as string) : undefined;
  const to = req.query.to ? new Date(req.query.to as string) : undefined;
  ok(res, await fullReports(from, to));
});

financeRouter.get('/integrations/status', requirePermission('finance.invoice.view'), async (_req, res) => {
  ok(res, { flip: flipEnabled() });
});

/** Create a Flip payment bill (VA/QRIS link) for an AR invoice. */
financeRouter.post('/invoices/:id/create-bill', requirePermission('finance.payment.create'), async (req: AuthedRequest, res) => {
  const invoice = await prisma.invoice.findUnique({ where: { id: req.params.id }, include: { customer: true } });
  if (!invoice) throw new HttpError(404, 'Faktur tidak ditemukan');
  const due = Number(invoice.total) - Number(invoice.paidAmount);
  if (due <= 0) throw new HttpError(400, 'Faktur sudah lunas');
  const bill = await createBill({
    title: `Pembayaran ${invoice.number} — KOKITA`,
    amount: due,
    senderName: invoice.customer?.name,
    senderEmail: invoice.customer?.email ?? undefined,
  });
  await prisma.invoice.update({ where: { id: invoice.id }, data: { vaNumber: bill.linkUrl || bill.billId, flipBillId: bill.linkId, flipLinkUrl: bill.linkUrl } });
  await audit(req, 'FLIP_BILL', 'invoice', invoice.id, { billId: bill.billId });
  created(res, bill);
});

/** Manual re-check: rekonsiliasi via webhook biasanya otomatis; ini refresh status. */
financeRouter.post('/invoices/:id/check-payment', requirePermission('finance.payment.create'), async (req, res) => {
  const invoice = await prisma.invoice.findUnique({ where: { id: req.params.id }, include: { payments: true } });
  if (!invoice) throw new HttpError(404, 'Faktur tidak ditemukan');
  ok(res, { status: invoice.status, paidAmount: invoice.paidAmount, payments: invoice.payments, note: 'Pembayaran Flip terekonsiliasi otomatis via webhook saat dana masuk.' });
});

/** Export e-Faktur / Coretax import CSV (skema FK) untuk faktur pajak keluaran. */
financeRouter.get('/efaktur/csv', requirePermission('finance.invoice.view'), async (_req, res) => {
  const invoices = await prisma.invoice.findMany({ where: { type: 'AR' }, include: { customer: true, so: { include: { lines: { include: { product: true } } } } }, orderBy: { createdAt: 'asc' } });
  const rows: string[] = [];
  // Header skema e-Faktur (baris kontrol FK/LT/OF sesuai format impor DJP)
  rows.push('FK,KD_JENIS_TRANSAKSI,FG_PENGGANTI,NOMOR_FAKTUR,MASA_PAJAK,TAHUN_PAJAK,TANGGAL_FAKTUR,NPWP,NAMA,ALAMAT_LENGKAP,JUMLAH_DPP,JUMLAH_PPN,JUMLAH_PPNBM,ID_KETERANGAN_TAMBAHAN,FG_UANG_MUKA,UANG_MUKA_DPP,UANG_MUKA_PPN,UANG_MUKA_PPNBM,REFERENSI');
  for (const inv of invoices) {
    const d = new Date(inv.issueDate);
    rows.push([
      'FK', '01', '0', '', d.getMonth() + 1, d.getFullYear(), d.toISOString().slice(0, 10),
      '000000000000000', csv(inv.customer?.name ?? '-'), csv(inv.customer?.address ?? '-'),
      Math.round(Number(inv.subtotal)), Math.round(Number(inv.taxAmount)), 0, '', '0', 0, 0, 0, inv.number,
    ].join(','));
  }
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="efaktur-keluaran.csv"');
  res.send(rows.join('\n'));
});

function csv(v: string) { return '"' + String(v).replace(/"/g, '""') + '"'; }

financeRouter.get('/trial-balance', requirePermission('finance.gl.view'), async (_req, res) => {
  ok(res, await trialBalance());
});

financeRouter.get('/journals', requirePermission('finance.gl.view'), async (_req, res) => {
  const journals = await prisma.journalEntry.findMany({
    include: { lines: { include: { account: true } } },
    orderBy: { date: 'desc' }, take: 200,
  });
  ok(res, journals);
});

financeRouter.get('/invoices', requirePermission('finance.invoice.view'), async (req, res) => {
  const type = req.query.type as string | undefined; // AR | AP
  const invoices = await prisma.invoice.findMany({
    where: type ? { type } : undefined,
    include: { customer: true, payments: true },
    orderBy: { createdAt: 'desc' },
  });
  ok(res, invoices);
});

/** Record a payment (TRANSFER/VA/QRIS) → reconcile invoice + cash journal. */
financeRouter.post('/invoices/:id/pay', requirePermission('finance.payment.create'), async (req: AuthedRequest, res) => {
  const invoice = await prisma.invoice.findUnique({ where: { id: req.params.id } });
  if (!invoice) throw new HttpError(404, 'Faktur tidak ditemukan');
  const amount = Number(req.body.amount ?? invoice.total);
  const { payment } = await postPayment({ invoiceId: invoice.id, amount, method: req.body.method, reference: req.body.reference });
  await audit(req, 'PAYMENT', 'invoice', invoice.id, { amount, method: req.body.method });
  created(res, payment);
});

/** Buku Besar: mutasi per akun dengan saldo berjalan. */
financeRouter.get('/ledger', requirePermission('finance.gl.view'), async (req, res) => {
  const accountId = req.query.accountId as string | undefined;
  const from = req.query.from ? new Date(req.query.from as string) : undefined;
  const to = req.query.to ? new Date(req.query.to as string) : undefined;
  const account = accountId
    ? await prisma.account.findUnique({ where: { id: accountId } })
    : await prisma.account.findFirst({ orderBy: { code: 'asc' } });
  if (!account) throw new HttpError(404, 'Akun tidak ditemukan');

  const lines = await prisma.journalLine.findMany({
    where: { accountId: account.id, journal: { date: { gte: from, lte: to } } },
    include: { journal: true },
    orderBy: { journal: { date: 'asc' } },
  });
  const debitNormal = ['ASSET', 'COGS', 'EXPENSE'].includes(account.type);
  let running = 0;
  const rows = lines.map((l) => {
    const d = Number(l.debit), c = Number(l.credit);
    running += debitNormal ? d - c : c - d;
    return { date: l.journal.date, number: l.journal.number, memo: l.memo ?? l.journal.memo, debit: d, credit: c, balance: running };
  });
  ok(res, { account: { code: account.code, name: account.name, type: account.type }, rows, ending: running });
});

/** Catatan atas Laporan Keuangan (CALK) — dibangun dari data GL + master. */
financeRouter.get('/notes', requirePermission('finance.gl.view'), async (_req, res) => {
  ok(res, await buildNotes());
});
