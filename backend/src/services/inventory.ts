import { prisma } from '../lib/prisma.js';
import { HttpError } from '../lib/http.js';

/** Receive a batch into stock — defaults to QUARANTINE until QC passes it. */
export async function receiveStock(opts: {
  productId: string;
  warehouseId: string;
  batchNo: string;
  qty: number;
  unitCost: number;
  expiryDate?: Date | null;
  qcStatus?: 'QUARANTINE' | 'PASSED';
  refType?: string;
  refId?: string;
}) {
  const item = await prisma.stockItem.create({
    data: {
      productId: opts.productId,
      warehouseId: opts.warehouseId,
      batchNo: opts.batchNo,
      qty: opts.qty,
      unitCost: opts.unitCost,
      expiryDate: opts.expiryDate ?? undefined,
      qcStatus: opts.qcStatus ?? 'QUARANTINE',
    },
  });
  await prisma.stockMovement.create({
    data: {
      stockItemId: item.id,
      warehouseId: opts.warehouseId,
      type: 'RECEIPT',
      qty: opts.qty,
      refType: opts.refType,
      refId: opts.refId,
    },
  });
  return item;
}

/**
 * Issue qty of a product using FEFO (First Expired, First Out).
 * Only PASSED (QC-cleared) batches are eligible. Returns the batches consumed
 * with the weighted unit cost — feeds real-time HPP in production.
 */
export async function issueStockFEFO(opts: {
  productId: string;
  qty: number;
  refType?: string;
  refId?: string;
  allowNegative?: boolean;
}) {
  const batches = await prisma.stockItem.findMany({
    where: { productId: opts.productId, qcStatus: 'PASSED', qty: { gt: 0 } },
    orderBy: [{ expiryDate: 'asc' }, { receivedAt: 'asc' }],
  });

  // Pengaman stok minus: tolak bila stok PASSED tidak mencukupi.
  if (!opts.allowNegative) {
    const available = batches.reduce((s, b) => s + Number(b.qty), 0);
    if (available < opts.qty) {
      const p = await prisma.product.findUnique({ where: { id: opts.productId } });
      throw new HttpError(422, `Stok tidak cukup untuk ${p?.name ?? 'produk'}: tersedia ${available}, diminta ${opts.qty}. Terima/QC-rilis stok dulu.`);
    }
  }

  let remaining = opts.qty;
  const consumed: { stockItemId: string; batchNo: string; qty: number; unitCost: number }[] = [];

  for (const b of batches) {
    if (remaining <= 0) break;
    const avail = Number(b.qty);
    const take = Math.min(avail, remaining);
    await prisma.stockItem.update({ where: { id: b.id }, data: { qty: avail - take } });
    await prisma.stockMovement.create({
      data: {
        stockItemId: b.id,
        warehouseId: b.warehouseId,
        type: 'ISSUE',
        qty: -take,
        refType: opts.refType,
        refId: opts.refId,
      },
    });
    consumed.push({ stockItemId: b.id, batchNo: b.batchNo, qty: take, unitCost: Number(b.unitCost) });
    remaining -= take;
  }

  const totalCost = consumed.reduce((s, c) => s + c.qty * c.unitCost, 0);
  return { consumed, shortBy: Math.max(0, remaining), totalCost };
}

/** On-hand quantity & value per product (for WMS + BI inventory turnover). */
export async function onHand(productId?: string) {
  const items = await prisma.stockItem.groupBy({
    by: ['productId', 'qcStatus'],
    where: productId ? { productId } : undefined,
    _sum: { qty: true },
  });
  return items.map((i) => ({
    productId: i.productId,
    qcStatus: i.qcStatus,
    qty: Number(i._sum.qty ?? 0),
  }));
}
