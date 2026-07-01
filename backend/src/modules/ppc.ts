import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { ok, created, HttpError } from '../lib/http.js';
import { audit } from '../lib/audit.js';
import { requirePermission, type AuthedRequest } from '../middleware/auth.js';
import { movingAverage, saveForecast } from '../services/forecast.js';
import { generateMpsFromForecast, releaseMps, capacityLoad, scheduleBoard } from '../services/ppc.js';
import { runFiniteSchedule, getCalendar } from '../services/scheduler.js';

export const ppcRouter = Router();

// ── Demand Forecasting ──
ppcRouter.get('/forecast/preview', requirePermission('production.plan.view'), async (_req, res) => {
  ok(res, await movingAverage());
});
ppcRouter.get('/forecast', requirePermission('production.plan.view'), async (req, res) => {
  const period = req.query.period as string | undefined;
  const rows = await prisma.forecast.findMany({ where: period ? { period } : {}, include: { product: true }, orderBy: { period: 'desc' } });
  ok(res, rows);
});
ppcRouter.post('/forecast/generate', requirePermission('production.plan.create'), async (req: AuthedRequest, res) => {
  const period = req.body.period;
  if (!/^\d{4}-\d{2}$/.test(period ?? '')) throw new HttpError(422, 'period wajib YYYY-MM');
  const saved = await saveForecast(period);
  await audit(req, 'GENERATE', 'forecast', period, { count: saved.length });
  created(res, { period, count: saved.length });
});

// ── MPS ──
ppcRouter.get('/mps', requirePermission('production.plan.view'), async (req, res) => {
  const period = req.query.period as string | undefined;
  const rows = await prisma.mpsEntry.findMany({ where: period ? { period } : {}, include: { product: true }, orderBy: [{ period: 'desc' }, { productId: 'asc' }] });
  ok(res, rows);
});
ppcRouter.post('/mps', requirePermission('production.plan.create'), async (req: AuthedRequest, res) => {
  const { productId, period, plannedQty, scheduledAt } = req.body;
  if (!productId || !period || plannedQty == null) throw new HttpError(422, 'productId, period, plannedQty wajib');
  const entry = await prisma.mpsEntry.upsert({
    where: { productId_period: { productId, period } },
    update: { plannedQty: Number(plannedQty), scheduledAt: scheduledAt ? new Date(scheduledAt) : undefined },
    create: { productId, period, plannedQty: Number(plannedQty), source: 'MANUAL', scheduledAt: scheduledAt ? new Date(scheduledAt) : undefined },
    include: { product: true },
  });
  await audit(req, 'UPSERT', 'mpsEntry', entry.id);
  created(res, entry);
});
ppcRouter.post('/mps/from-forecast', requirePermission('production.plan.create'), async (req: AuthedRequest, res) => {
  const period = req.body.period;
  const entries = await generateMpsFromForecast(period);
  await audit(req, 'GENERATE', 'mps', period, { count: entries.length });
  created(res, { period, count: entries.length });
});
ppcRouter.put('/mps/:id', requirePermission('production.plan.update'), async (req: AuthedRequest, res) => {
  const { status, plannedQty, scheduledAt } = req.body;
  const data: any = {};
  if (status) data.status = status; // DRAFT | FIRM
  if (plannedQty != null) data.plannedQty = Number(plannedQty);
  if (scheduledAt) data.scheduledAt = new Date(scheduledAt);
  const entry = await prisma.mpsEntry.update({ where: { id: req.params.id }, data, include: { product: true } });
  await audit(req, 'UPDATE', 'mpsEntry', entry.id);
  ok(res, entry);
});
ppcRouter.post('/mps/release', requirePermission('production.wo.create'), async (req: AuthedRequest, res) => {
  const period = req.body.period;
  const result = await releaseMps(period);
  await audit(req, 'RELEASE', 'mps', period, { generated: result.length });
  ok(res, result);
});

// ── Capacity & Schedule ──
ppcRouter.get('/capacity', requirePermission('production.plan.view'), async (req, res) => {
  const from = req.query.from ? new Date(req.query.from as string) : new Date();
  const to = req.query.to ? new Date(req.query.to as string) : new Date(Date.now() + 7 * 86400000);
  ok(res, await capacityLoad(from, to));
});
ppcRouter.get('/schedule', requirePermission('production.wo.view', 'production.plan.view'), async (req, res) => {
  const from = req.query.from ? new Date(req.query.from as string) : new Date(Date.now() - 3 * 86400000);
  const to = req.query.to ? new Date(req.query.to as string) : new Date(Date.now() + 14 * 86400000);
  ok(res, await scheduleBoard(from, to));
});

/** Jalankan finite-capacity scheduler → simpan start/end tiap operasi. */
ppcRouter.post('/schedule/run', requirePermission('production.plan.update', 'production.wo.update'), async (req: AuthedRequest, res) => {
  const from = req.body.from ? new Date(req.body.from) : new Date();
  const result = await runFiniteSchedule(from);
  await audit(req, 'SCHEDULE', 'production', undefined, result);
  ok(res, result);
});

/** Gantt per work center (lajur mesin) dari hasil scheduler. */
ppcRouter.get('/schedule/gantt', requirePermission('production.wo.view', 'production.plan.view'), async (_req, res) => {
  const centers = await prisma.workCenter.findMany({ where: { isActive: true }, orderBy: { code: 'asc' } });
  const ops = await prisma.workOrderOperation.findMany({
    where: { scheduledStart: { not: null }, status: { not: 'DONE' } },
    include: { wo: { include: { product: true } }, workCenter: true },
    orderBy: { scheduledStart: 'asc' },
  });
  const lanes = centers.map((wc) => ({
    workCenter: wc.name, code: wc.code,
    tasks: ops.filter((o) => o.workCenterId === wc.id).map((o) => ({
      id: o.id, wo: o.wo.number, product: o.wo.product.name, name: o.name,
      start: o.scheduledStart, end: o.scheduledEnd, status: o.status, plannedMins: o.plannedMins,
    })),
  }));
  ok(res, lanes);
});

// ── Kalender kerja ──
ppcRouter.get('/calendar', requirePermission('production.plan.view'), async (_req, res) => {
  const cal = await getCalendar();
  const holidays = await prisma.holiday.findMany({ orderBy: { date: 'asc' } });
  ok(res, { workingWeekdays: cal.workingWeekdays, holidays });
});
ppcRouter.put('/calendar', requirePermission('production.plan.update'), async (req: AuthedRequest, res) => {
  const days: number[] = req.body.workingWeekdays;
  if (!Array.isArray(days)) throw new HttpError(422, 'workingWeekdays wajib array angka 0-6 (0=Minggu)');
  await prisma.setting.upsert({ where: { key: 'ppc.workingWeekdays' }, update: { value: days }, create: { key: 'ppc.workingWeekdays', value: days } });
  await audit(req, 'UPDATE', 'ppc.calendar', undefined, { days });
  ok(res, { workingWeekdays: days });
});
