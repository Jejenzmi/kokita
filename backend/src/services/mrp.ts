import { prisma } from '../lib/prisma.js';

/**
 * Material Requirement Planning.
 * Gross requirement = materials needed by all PLANNED/RELEASED work orders
 * (exploded through their BOM) + reorder top-up for raw materials below minStock.
 * Net = gross - PASSED on-hand. Suggestions with net>0 become a Purchase Requisition.
 */
export async function runMrp() {
  const openWos = await prisma.workOrder.findMany({
    where: { status: { in: ['PLANNED', 'RELEASED', 'IN_PROGRESS'] } },
    include: { bom: { include: { lines: true } } },
  });

  const gross = new Map<string, number>();
  for (const wo of openWos) {
    const ratio = Number(wo.plannedQty) / Number(wo.bom.outputQty || 1);
    for (const line of wo.bom.lines) {
      const need = Number(line.qty) * ratio * (1 + Number(line.scrapRate) / 100);
      gross.set(line.productId, (gross.get(line.productId) ?? 0) + need);
    }
  }

  const materials = await prisma.product.findMany({
    where: { type: { in: ['RAW_MATERIAL', 'PACKAGING'] }, isActive: true },
    include: { uom: true },
  });

  const onHandRows = await prisma.stockItem.groupBy({
    by: ['productId'],
    where: { qcStatus: 'PASSED', qty: { gt: 0 } },
    _sum: { qty: true },
  });
  const onHand = new Map(onHandRows.map((r) => [r.productId, Number(r._sum.qty ?? 0)]));

  const suggestions = materials.map((m) => {
    const available = onHand.get(m.id) ?? 0;
    const fromWo = gross.get(m.id) ?? 0;
    const reorder = Number(m.minStock);
    const required = Math.max(fromWo, reorder);
    const net = Math.max(0, required - available);
    return {
      productId: m.id,
      sku: m.sku,
      name: m.name,
      uom: m.uom.code,
      onHand: available,
      grossRequirement: fromWo,
      minStock: reorder,
      suggestedQty: net,
      standardCost: Number(m.standardCost),
      estimatedValue: net * Number(m.standardCost),
    };
  });

  return suggestions.filter((s) => s.suggestedQty > 0).sort((a, b) => b.estimatedValue - a.estimatedValue);
}
