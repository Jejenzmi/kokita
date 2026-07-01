import { prisma } from '../lib/prisma.js';
import { nextNumber } from '../lib/sequence.js';
import { issueStockFEFO } from './inventory.js';

/**
 * Keluarkan (issue/picking) bahan untuk Work Order SEBELUM produksi selesai,
 * memakai FEFO. Membuat MaterialIssue + baris beserta biaya aktual, lalu
 * menandai WO.materialsIssued=true agar completion tidak backflush ulang.
 */
export async function issueMaterials(woId: string, issuedBy?: string) {
  const wo = await prisma.workOrder.findUnique({ where: { id: woId }, include: { bom: { include: { lines: { include: { product: true } } } } } });
  if (!wo) throw new Error('Work Order tidak ditemukan');
  if (wo.materialsIssued) throw new Error('Bahan untuk WO ini sudah dikeluarkan');

  const ratio = Number(wo.plannedQty) / Number(wo.bom.outputQty || 1);
  const number = await nextNumber('MI');
  const lines: any[] = [];
  let totalCost = 0;

  for (const bl of wo.bom.lines) {
    const need = Number(bl.qty) * ratio * (1 + Number(bl.scrapRate) / 100);
    const result = await issueStockFEFO({ productId: bl.productId, qty: need, refType: 'MATERIAL_ISSUE', refId: wo.id });
    totalCost += result.totalCost;
    for (const c of result.consumed) {
      lines.push({ productId: bl.productId, batchNo: c.batchNo, qty: c.qty, unitCost: c.unitCost });
    }
  }

  const issue = await prisma.materialIssue.create({
    data: { number, woId: wo.id, totalCost, issuedBy, lines: { create: lines } },
    include: { lines: { include: { product: true } } },
  });
  await prisma.workOrder.update({ where: { id: wo.id }, data: { materialsIssued: true, status: wo.status === 'PLANNED' ? 'RELEASED' : wo.status } });
  return issue;
}
