import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { ok, created, HttpError } from '../lib/http.js';
import { audit } from '../lib/audit.js';
import { nextNumber } from '../lib/sequence.js';
import { requirePermission, type AuthedRequest } from '../middleware/auth.js';
import { runMrp } from '../services/mrp.js';
import { receiveStock } from '../services/inventory.js';
import { postJournal } from '../services/accounting.js';

export const procurementRouter = Router();

// ── MRP ──
procurementRouter.get('/mrp/run', requirePermission('procurement.mrp.run', 'production.plan.view'), async (_req, res) => {
  ok(res, await runMrp());
});

/** Turn MRP suggestions into a Purchase Requisition. */
procurementRouter.post('/mrp/to-pr', requirePermission('procurement.pr.create'), async (req: AuthedRequest, res) => {
  const lines: { productId: string; qty: number }[] = req.body.lines ?? [];
  if (!lines.length) throw new HttpError(422, 'Tidak ada item untuk dijadikan PR');
  const number = await nextNumber('PR');
  const pr = await prisma.purchaseRequisition.create({
    data: {
      number, source: 'MRP', status: 'SUBMITTED', requestedBy: req.user?.username,
      lines: { create: lines.map((l) => ({ productId: l.productId, qty: l.qty })) },
    },
    include: { lines: { include: { product: true } } },
  });
  await audit(req, 'CREATE', 'purchaseRequisition', pr.id, { source: 'MRP' });
  created(res, pr);
});

// ── Purchase Order ──
function recalcPo(lines: { qty: number; price: number }[], taxRate: number) {
  const subtotal = lines.reduce((s, l) => s + l.qty * l.price, 0);
  const taxAmount = (subtotal * taxRate) / 100;
  return { subtotal, taxAmount, total: subtotal + taxAmount };
}

procurementRouter.post('/po', requirePermission('procurement.po.create'), async (req: AuthedRequest, res) => {
  const { supplierId, expectedDate, taxRate = 11, note, lines = [] } = req.body;
  if (!supplierId || !lines.length) throw new HttpError(422, 'supplierId & minimal 1 item wajib');
  const totals = recalcPo(lines, Number(taxRate));
  const number = await nextNumber('PO');
  const po = await prisma.purchaseOrder.create({
    data: {
      number, supplierId, expectedDate: expectedDate ? new Date(expectedDate) : null,
      taxRate, note, ...totals,
      lines: { create: lines.map((l: any) => ({ productId: l.productId, qty: l.qty, price: l.price })) },
    },
    include: { lines: { include: { product: true } }, supplier: true },
  });
  await audit(req, 'CREATE', 'purchaseOrder', po.id);
  created(res, po);
});

procurementRouter.post('/po/:id/approve', requirePermission('procurement.po.approve'), async (req: AuthedRequest, res) => {
  const po = await prisma.purchaseOrder.findUnique({ where: { id: req.params.id } });
  if (!po) throw new HttpError(404, 'PO tidak ditemukan');
  if (po.status !== 'DRAFT') throw new HttpError(400, 'Hanya PO DRAFT yang dapat disetujui');
  const updated = await prisma.purchaseOrder.update({
    where: { id: po.id }, data: { status: 'APPROVED', approvedBy: req.user?.username },
  });
  await audit(req, 'APPROVE', 'purchaseOrder', po.id);
  ok(res, updated);
});

/** Receive goods: create GRN, push batches into QUARANTINE stock, post AP journal. */
procurementRouter.post('/po/:id/receive', requirePermission('procurement.receive', 'inventory.receive'), async (req: AuthedRequest, res) => {
  const po = await prisma.purchaseOrder.findUnique({ where: { id: req.params.id }, include: { lines: { include: { product: true } } } });
  if (!po) throw new HttpError(404, 'PO tidak ditemukan');
  if (po.status === 'DRAFT') throw new HttpError(400, 'PO harus disetujui sebelum diterima');

  const rawWh = await prisma.warehouse.findFirst({ where: { type: 'RAW' } }) ?? await prisma.warehouse.findFirst();
  if (!rawWh) throw new HttpError(400, 'Belum ada gudang');

  const grnNumber = await nextNumber('GRN');
  const recvLines = (req.body.lines ?? po.lines.map((l) => ({ productId: l.productId, qty: Number(l.qty) }))) as any[];

  const grn = await prisma.goodsReceipt.create({
    data: {
      number: grnNumber, poId: po.id, dockNote: req.body.dockNote, receivedBy: req.user?.username,
      lines: {
        create: recvLines.map((l) => ({
          productId: l.productId, qty: l.qty,
          batchNo: l.batchNo ?? `${grnNumber}-${l.productId.slice(-4)}`,
          expiryDate: l.expiryDate ? new Date(l.expiryDate) : null,
        })),
      },
    },
    include: { lines: true },
  });

  let grandValue = 0;
  for (const l of grn.lines) {
    const poLine = po.lines.find((p) => p.productId === l.productId);
    const unitCost = poLine ? Number(poLine.price) : 0;
    grandValue += Number(l.qty) * unitCost;
    await receiveStock({
      productId: l.productId, warehouseId: rawWh.id, batchNo: l.batchNo,
      qty: Number(l.qty), unitCost, expiryDate: l.expiryDate, qcStatus: 'QUARANTINE',
      refType: 'GRN', refId: grn.id,
    });
    // Update product standard cost to latest purchase price (drives downstream HPP)
    if (poLine) await prisma.product.update({ where: { id: l.productId }, data: { standardCost: unitCost } });
    if (poLine) await prisma.purchaseOrderLine.update({ where: { id: poLine.id }, data: { qtyReceived: { increment: Number(l.qty) } } });
  }

  await prisma.purchaseOrder.update({ where: { id: po.id }, data: { status: 'RECEIVED' } });

  const tax = (grandValue * Number(po.taxRate)) / 100;
  await postJournal({
    memo: `Penerimaan barang ${grnNumber} (PO ${po.number})`,
    refType: 'GRN', refId: grn.id,
    lines: [
      { accountCode: '1-1200', debit: grandValue, memo: 'Persediaan Bahan Baku' },
      { accountCode: '1-1500', debit: tax, memo: 'PPN Masukan' },
      { accountCode: '2-1000', credit: grandValue + tax, memo: 'Hutang Usaha' },
    ],
  });

  await audit(req, 'RECEIVE', 'purchaseOrder', po.id, { grn: grnNumber });
  created(res, { grn, value: grandValue });
});
