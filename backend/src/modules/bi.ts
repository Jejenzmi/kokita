import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { ok } from '../lib/http.js';
import { requirePermission } from '../middleware/auth.js';
import { trialBalance } from '../services/accounting.js';
import { cached } from '../services/cache.js';

export const biRouter = Router();

/** Executive dashboard aggregates for the BI layer (cached 30s via Redis when available). */
biRouter.get('/dashboard', requirePermission('bi.dashboard.view'), async (_req, res) => {
  ok(res, await cached('bi:dashboard', 30, computeDashboard));
});

async function computeDashboard() {
  const [
    salesAgg, poAgg, woDone, machines, quarantine, openComplaints, expiringDocs,
    arInvoices, customers, suppliers, lowStock,
  ] = await Promise.all([
    prisma.salesOrder.aggregate({ _sum: { total: true }, _count: true, where: { status: { in: ['CONFIRMED', 'DELIVERED', 'INVOICED'] } } }),
    prisma.purchaseOrder.aggregate({ _sum: { total: true }, _count: true }),
    prisma.workOrder.count({ where: { status: 'DONE' } }),
    prisma.machine.findMany({ select: { name: true, status: true, oee: true } }),
    prisma.stockItem.count({ where: { qcStatus: 'QUARANTINE', qty: { gt: 0 } } }),
    prisma.complaint.count({ where: { status: { not: 'RESOLVED' } } }),
    prisma.complianceDoc.count({ where: { status: { in: ['EXPIRING', 'EXPIRED'] } } }),
    prisma.invoice.findMany({ where: { type: 'AR' } }),
    prisma.customer.count({ where: { isActive: true } }),
    prisma.supplier.count({ where: { isActive: true } }),
    prisma.product.findMany({ where: { minStock: { gt: 0 } }, select: { id: true, name: true, sku: true, minStock: true } }),
  ]);

  const tb = await trialBalance();
  const revenue = tb.filter((a) => a.type === 'REVENUE').reduce((s, a) => s - a.balance, 0);
  const cogs = tb.filter((a) => a.type === 'COGS').reduce((s, a) => s + a.balance, 0);
  const grossMargin = revenue > 0 ? ((revenue - cogs) / revenue) * 100 : 0;

  const avgOee = machines.length ? machines.reduce((s, m) => s + Number(m.oee), 0) / machines.length : 0;
  const arOutstanding = arInvoices.reduce((s, i) => s + (Number(i.total) - Number(i.paidAmount)), 0);

  // Top products by stock value (proxy for inventory turnover focus)
  const stockValue = await prisma.stockItem.findMany({
    where: { qty: { gt: 0 } }, include: { product: true }, take: 500,
  });
  const byProduct = new Map<string, { name: string; value: number }>();
  for (const s of stockValue) {
    const cur = byProduct.get(s.productId) ?? { name: s.product.name, value: 0 };
    cur.value += Number(s.qty) * Number(s.unitCost);
    byProduct.set(s.productId, cur);
  }
  const topInventory = [...byProduct.values()].sort((a, b) => b.value - a.value).slice(0, 6);

  return {
    kpi: {
      salesTotal: Number(salesAgg._sum.total ?? 0),
      salesCount: salesAgg._count,
      poTotal: Number(poAgg._sum.total ?? 0),
      poCount: poAgg._count,
      revenue, cogs, grossMargin,
      avgOee, woDone, quarantine, openComplaints, expiringDocs,
      arOutstanding, customers, suppliers,
    },
    machines,
    topInventory,
    lowStockCount: lowStock.length,
  };
}
