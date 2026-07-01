import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { ok, HttpError } from '../lib/http.js';
import { audit } from '../lib/audit.js';
import { requirePermission, type AuthedRequest } from '../middleware/auth.js';
import { issueStockFEFO, receiveStock, onHand } from '../services/inventory.js';
import { postJournal } from '../services/accounting.js';

export const inventoryRouter = Router();

/** On-hand summary per product (PASSED) for the opname sheet. */
inventoryRouter.get('/on-hand', requirePermission('inventory.stock.view'), async (_req, res) => {
  const rows = await onHand();
  ok(res, rows);
});

/**
 * Reconcile a stock opname: compare counted vs system (PASSED) qty per product,
 * post adjustment movements + a single GL entry for the net variance.
 */
inventoryRouter.post('/opnames/:id/reconcile', requirePermission('inventory.opname.update'), async (req: AuthedRequest, res) => {
  const opname = await prisma.stockOpname.findUnique({ where: { id: req.params.id } });
  if (!opname) throw new HttpError(404, 'Opname tidak ditemukan');
  if (opname.status === 'RECONCILED') throw new HttpError(400, 'Opname sudah direkonsiliasi');
  const lines: { productId: string; countedQty: number }[] = req.body.lines ?? [];
  if (!lines.length) throw new HttpError(422, 'Tidak ada item untuk direkonsiliasi');

  const whRaw = await prisma.warehouse.findFirst({ where: { type: 'RAW' } }) ?? await prisma.warehouse.findFirst();
  if (!whRaw) throw new HttpError(400, 'Belum ada gudang');

  const journalLines: { accountCode: string; debit?: number; credit?: number; memo?: string }[] = [];
  const results: any[] = [];

  for (const l of lines) {
    const product = await prisma.product.findUnique({ where: { id: l.productId } });
    if (!product) continue;
    const agg = await prisma.stockItem.aggregate({ where: { productId: l.productId, qcStatus: 'PASSED', qty: { gt: 0 } }, _sum: { qty: true } });
    const systemQty = Number(agg._sum.qty ?? 0);
    const diff = Number(l.countedQty) - systemQty;
    if (Math.abs(diff) < 0.0001) { results.push({ productId: l.productId, systemQty, diff: 0 }); continue; }

    const cost = Number(product.standardCost);
    const invAccount = product.type === 'FINISHED_GOOD' ? '1-1300' : '1-1200';
    if (diff > 0) {
      await receiveStock({ productId: l.productId, warehouseId: whRaw.id, batchNo: `OPNAME-${opname.number}-${product.sku}`, qty: diff, unitCost: cost, qcStatus: 'PASSED', refType: 'OPNAME', refId: opname.id });
      journalLines.push({ accountCode: invAccount, debit: diff * cost, memo: `Selisih lebih ${product.name}` });
      journalLines.push({ accountCode: '6-1000', credit: diff * cost, memo: `Selisih opname ${product.name}` });
    } else {
      await issueStockFEFO({ productId: l.productId, qty: -diff, refType: 'OPNAME', refId: opname.id, allowNegative: true });
      journalLines.push({ accountCode: '6-1000', debit: -diff * cost, memo: `Selisih kurang ${product.name}` });
      journalLines.push({ accountCode: invAccount, credit: -diff * cost, memo: `Selisih opname ${product.name}` });
    }
    results.push({ productId: l.productId, name: product.name, systemQty, countedQty: l.countedQty, diff });
  }

  if (journalLines.length) {
    await postJournal({ memo: `Rekonsiliasi stok opname ${opname.number}`, refType: 'OPNAME', refId: opname.id, lines: journalLines });
  }
  await prisma.stockOpname.update({ where: { id: opname.id }, data: { status: 'RECONCILED' } });
  await audit(req, 'RECONCILE', 'stockOpname', opname.id, { items: results.length });
  ok(res, { results });
});
