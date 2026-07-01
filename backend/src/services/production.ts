import { prisma } from '../lib/prisma.js';
import { issueStockFEFO, receiveStock } from './inventory.js';
import { postJournal } from './accounting.js';
import { nextNumber } from '../lib/sequence.js';

/**
 * Estimate HPP/unit for a BOM from CURRENT material standard costs.
 * Used by R&D simulation and the Sales price recommendation engine, so a
 * spike in chili price (Procurement) instantly re-prices everything downstream.
 */
export async function estimateBomHpp(bomId: string) {
  const bom = await prisma.bom.findUnique({ where: { id: bomId }, include: { lines: { include: { product: true } } } });
  if (!bom) throw new Error('BOM tidak ditemukan');
  const materialCost = bom.lines.reduce((s, l) => {
    const grossQty = Number(l.qty) * (1 + Number(l.scrapRate) / 100);
    return s + grossQty * Number(l.product.standardCost);
  }, 0);
  const total = materialCost + Number(bom.laborCost) + Number(bom.overheadCost);
  const unit = total / Number(bom.outputQty || 1);
  return { materialCost, laborCost: Number(bom.laborCost), overheadCost: Number(bom.overheadCost), total, unitHpp: unit };
}

/** Estimate HPP for an R&D formulation (sandbox), no stock movement. */
export async function estimateFormulationHpp(formulationId: string) {
  const f = await prisma.formulation.findUnique({
    where: { id: formulationId },
    include: { lines: { include: { product: true } } },
  });
  if (!f) throw new Error('Formulasi tidak ditemukan');
  const materialCost = f.lines.reduce((s, l) => s + Number(l.qty) * Number(l.product.standardCost), 0);
  const unit = materialCost / Number(f.targetYield || 1);
  return { materialCost, unitHpp: unit };
}

/**
 * Complete a Work Order:
 *  1. Consume BOM materials via FEFO → actual material cost
 *  2. HPP = (material + labor + overhead) / produced qty
 *  3. Receive finished-goods batch (PASSED, expiry from shelf life)
 *  4. Update product.standardCost (real-time COGS that flows to Finance + Sales)
 *  5. Post GL: Dr Finished Goods / Cr Raw Material + Labor + Overhead
 */
export async function completeWorkOrder(woId: string, producedQty: number, scrapQty = 0) {
  const wo = await prisma.workOrder.findUnique({
    where: { id: woId },
    include: { bom: { include: { lines: true } }, product: true },
  });
  if (!wo) throw new Error('Work Order tidak ditemukan');
  if (wo.status === 'DONE') throw new Error('Work Order sudah selesai');

  const batchRatio = producedQty / Number(wo.bom.outputQty || 1);
  let materialCost = 0;

  if (wo.materialsIssued) {
    // Bahan sudah dikeluarkan lewat Material Issue — pakai biaya aktual, jangan konsumsi ulang.
    const issued = await prisma.materialIssueLine.findMany({ where: { issue: { woId: wo.id } } });
    materialCost = issued.reduce((s, l) => s + Number(l.qty) * Number(l.unitCost), 0);
  } else {
    // Backflush: konsumsi bahan via FEFO saat penyelesaian.
    for (const line of wo.bom.lines) {
      const need = Number(line.qty) * batchRatio * (1 + Number(line.scrapRate) / 100);
      const result = await issueStockFEFO({ productId: line.productId, qty: need, refType: 'WORK_ORDER', refId: wo.id });
      materialCost += result.totalCost;
    }
  }

  const laborCost = Number(wo.bom.laborCost) * batchRatio;
  const overheadCost = Number(wo.bom.overheadCost) * batchRatio;
  const totalCost = materialCost + laborCost + overheadCost;
  const unitCost = producedQty > 0 ? totalCost / producedQty : 0;

  const batchNo = wo.batchNo ?? `WO-${wo.number}`;
  const shelfDays = wo.product.shelfLifeDays ?? 365;
  const expiryDate = new Date(Date.now() + shelfDays * 86400000);

  await receiveStock({
    productId: wo.productId,
    warehouseId: await finishedWarehouseId(),
    batchNo,
    qty: producedQty,
    unitCost,
    expiryDate,
    qcStatus: 'QUARANTINE', // finished goods still need QC release
    refType: 'WORK_ORDER',
    refId: wo.id,
  });

  await prisma.product.update({ where: { id: wo.productId }, data: { standardCost: unitCost } });

  await prisma.workOrder.update({
    where: { id: wo.id },
    data: { status: 'DONE', producedQty, scrapQty, batchNo, materialCost, totalCost, unitCost },
  });

  await postJournal({
    memo: `Produksi ${wo.number} — ${wo.product.name}`,
    refType: 'WORK_ORDER',
    refId: wo.id,
    lines: [
      { accountCode: '1-1300', debit: totalCost, memo: 'Persediaan Barang Jadi' },
      { accountCode: '1-1200', credit: materialCost, memo: 'Pemakaian Bahan Baku' },
      { accountCode: '5-2000', credit: laborCost, memo: 'Biaya Tenaga Kerja Langsung' },
      { accountCode: '5-3000', credit: overheadCost, memo: 'Overhead Pabrik' },
    ],
  });

  return { materialCost, laborCost, overheadCost, totalCost, unitCost, batchNo };
}

let _finishedWh: string | null = null;
async function finishedWarehouseId() {
  if (_finishedWh) return _finishedWh;
  const wh = await prisma.warehouse.findFirst({ where: { type: 'FINISHED' } }) ?? await prisma.warehouse.findFirst();
  if (!wh) throw new Error('Tidak ada gudang barang jadi');
  _finishedWh = wh.id;
  return wh.id;
}
