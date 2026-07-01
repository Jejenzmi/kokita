import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { ok, created, HttpError } from '../lib/http.js';
import { audit } from '../lib/audit.js';
import { nextNumber } from '../lib/sequence.js';
import { requirePermission, type AuthedRequest } from '../middleware/auth.js';
import { completeWorkOrder, estimateBomHpp } from '../services/production.js';
import { issueMaterials } from '../services/materialIssue.js';

export const productionRouter = Router();

// ── Routing (operasi bertahap pada BOM) ──
productionRouter.put('/boms/:id/routing', requirePermission('production.bom.update'), async (req: AuthedRequest, res) => {
  const ops: any[] = req.body.operations ?? [];
  await prisma.routingOperation.deleteMany({ where: { bomId: req.params.id } });
  if (ops.length) {
    await prisma.routingOperation.createMany({
      data: ops.map((o, i) => ({ bomId: req.params.id, seq: o.seq ?? i + 1, name: o.name, workCenterId: o.workCenterId, minutesPerUnit: Number(o.minutesPerUnit ?? 0), setupMins: Number(o.setupMins ?? 0) })),
    });
  }
  await audit(req, 'UPDATE', 'bom.routing', req.params.id, { count: ops.length });
  ok(res, await prisma.routingOperation.findMany({ where: { bomId: req.params.id }, include: { workCenter: true }, orderBy: { seq: 'asc' } }));
});
productionRouter.get('/boms/:id/routing', requirePermission('production.bom.view'), async (req, res) => {
  ok(res, await prisma.routingOperation.findMany({ where: { bomId: req.params.id }, include: { workCenter: true }, orderBy: { seq: 'asc' } }));
});

// ── WIP: operasi Work Order ──
productionRouter.get('/work-orders/:id/operations', requirePermission('production.wo.view'), async (req, res) => {
  ok(res, await prisma.workOrderOperation.findMany({ where: { woId: req.params.id }, include: { workCenter: true }, orderBy: { seq: 'asc' } }));
});
productionRouter.post('/work-orders/:id/operations/:opId/progress', requirePermission('production.wo.update', 'production.wo.complete'), async (req: AuthedRequest, res) => {
  const { status, completedQty, operator } = req.body;
  const data: any = {};
  if (status) {
    data.status = status;
    if (status === 'IN_PROGRESS') data.startedAt = new Date();
    if (status === 'DONE') data.finishedAt = new Date();
  }
  if (completedQty != null) data.completedQty = Number(completedQty);
  if (operator) data.operator = operator;
  const op = await prisma.workOrderOperation.update({ where: { id: req.params.opId }, data, include: { workCenter: true } });
  // Jika ada operasi berjalan, tandai WO IN_PROGRESS
  if (status === 'IN_PROGRESS') await prisma.workOrder.update({ where: { id: req.params.id }, data: { status: 'IN_PROGRESS' } }).catch(() => {});
  await audit(req, 'PROGRESS', 'workOrderOperation', op.id, { status });
  ok(res, op);
});

// ── Material Issue (picking bahan terpisah, bukan backflush) ──
productionRouter.post('/work-orders/:id/issue-materials', requirePermission('production.wo.update', 'inventory.stock.update'), async (req: AuthedRequest, res) => {
  const issue = await issueMaterials(req.params.id, req.user?.username);
  await audit(req, 'ISSUE_MATERIALS', 'workOrder', req.params.id, { number: issue.number, cost: issue.totalCost });
  created(res, issue);
});

/** Live HPP estimate for a BOM (pulls current material standard costs). */
productionRouter.get('/bom/:id/hpp', requirePermission('production.bom.view', 'rnd.formula.view'), async (req, res) => {
  ok(res, await estimateBomHpp(req.params.id));
});

/** Create a BOM with component lines (BOM builder). */
productionRouter.post('/boms', requirePermission('production.bom.create'), async (req: AuthedRequest, res) => {
  const { code, productId, version = '1.0', outputQty = 1, laborCost = 0, overheadCost = 0, note, lines = [] } = req.body;
  if (!code || !productId || !lines.length) throw new HttpError(422, 'code, produk output & minimal 1 komponen wajib');
  const bom = await prisma.bom.create({
    data: {
      code, productId, version, outputQty: Number(outputQty), laborCost: Number(laborCost), overheadCost: Number(overheadCost), note,
      lines: { create: lines.filter((l: any) => l.productId).map((l: any) => ({ productId: l.productId, qty: Number(l.qty), scrapRate: Number(l.scrapRate ?? 0) })) },
    },
    include: { product: true, lines: { include: { product: true } } },
  });
  await audit(req, 'CREATE', 'bom', bom.id);
  created(res, bom);
});

/** Update BOM header + replace lines (versioning-friendly). */
productionRouter.put('/boms/:id', requirePermission('production.bom.update'), async (req: AuthedRequest, res) => {
  const { code, version, outputQty, laborCost, overheadCost, note, isActive, lines } = req.body;
  const data: any = { code, version, outputQty, laborCost, overheadCost, note, isActive };
  Object.keys(data).forEach((k) => data[k] === undefined && delete data[k]);
  if (Array.isArray(lines)) {
    await prisma.bomLine.deleteMany({ where: { bomId: req.params.id } });
    data.lines = { create: lines.filter((l: any) => l.productId).map((l: any) => ({ productId: l.productId, qty: Number(l.qty), scrapRate: Number(l.scrapRate ?? 0) })) };
  }
  const bom = await prisma.bom.update({ where: { id: req.params.id }, data, include: { product: true, lines: { include: { product: true } } } });
  await audit(req, 'UPDATE', 'bom', bom.id);
  ok(res, bom);
});

/** Create a work order from a BOM. */
productionRouter.post('/work-orders', requirePermission('production.wo.create'), async (req: AuthedRequest, res) => {
  const { bomId, plannedQty, scheduledAt } = req.body;
  const bom = await prisma.bom.findUnique({ where: { id: bomId } });
  if (!bom) throw new HttpError(404, 'BOM tidak ditemukan');
  const number = await nextNumber('WO');
  const wo = await prisma.workOrder.create({
    data: {
      number, bomId, productId: bom.productId, plannedQty: Number(plannedQty),
      scheduledAt: scheduledAt ? new Date(scheduledAt) : null, status: 'PLANNED',
    },
    include: { product: true, bom: true },
  });
  await audit(req, 'CREATE', 'workOrder', wo.id);
  created(res, wo);
});

productionRouter.post('/work-orders/:id/release', requirePermission('production.wo.update'), async (req: AuthedRequest, res) => {
  const wo = await prisma.workOrder.update({ where: { id: req.params.id }, data: { status: 'RELEASED' } });
  await audit(req, 'RELEASE', 'workOrder', wo.id);
  ok(res, wo);
});

/** Complete production → consume materials (FEFO), compute real HPP, post GL. */
productionRouter.post('/work-orders/:id/complete', requirePermission('production.wo.complete'), async (req: AuthedRequest, res) => {
  const { producedQty, scrapQty = 0 } = req.body;
  if (!producedQty || producedQty <= 0) throw new HttpError(422, 'producedQty wajib > 0');
  const result = await completeWorkOrder(req.params.id, Number(producedQty), Number(scrapQty));
  await audit(req, 'COMPLETE', 'workOrder', req.params.id, result);
  ok(res, result);
});
