import { prisma } from '../lib/prisma.js';
import { nextNumber } from '../lib/sequence.js';
import { getCalendar, workingDaysBetween, effectiveDailyMins } from './scheduler.js';

/** Bangun MPS dari forecast periode (upsert per produk). */
export async function generateMpsFromForecast(period: string) {
  const forecasts = await prisma.forecast.findMany({ where: { period }, include: { product: true } });
  if (!forecasts.length) throw new Error(`Belum ada forecast untuk periode ${period}. Jalankan forecast dulu.`);
  const entries = [];
  for (const f of forecasts) {
    const e = await prisma.mpsEntry.upsert({
      where: { productId_period: { productId: f.productId, period } },
      update: { plannedQty: f.qty, source: 'FORECAST' },
      create: { productId: f.productId, period, plannedQty: f.qty, source: 'FORECAST', status: 'DRAFT' },
    });
    entries.push(e);
  }
  return entries;
}

/**
 * Rilis MPS periode → generate Work Order + operasinya (dari routing BOM).
 * Hanya entry berstatus FIRM & belum ter-generate yang diproses.
 */
export async function releaseMps(period: string) {
  const entries = await prisma.mpsEntry.findMany({
    where: { period, status: 'FIRM', woGenerated: false, plannedQty: { gt: 0 } },
    include: { product: true },
  });
  if (!entries.length) throw new Error('Tidak ada entri MPS berstatus FIRM yang siap dirilis untuk periode ini.');

  const created = [];
  for (const e of entries) {
    const bom = await prisma.bom.findFirst({ where: { productId: e.productId, isActive: true }, include: { routing: { include: { workCenter: true }, orderBy: { seq: 'asc' } } } });
    if (!bom) { created.push({ product: e.product.name, error: 'BOM aktif tidak ada' }); continue; }

    const number = await nextNumber('WO');
    const qty = Number(e.plannedQty);
    const wo = await prisma.workOrder.create({
      data: {
        number, bomId: bom.id, productId: e.productId, plannedQty: qty,
        status: 'PLANNED', scheduledAt: e.scheduledAt ?? new Date(),
        operations: {
          create: bom.routing.map((op) => ({
            seq: op.seq, name: op.name, workCenterId: op.workCenterId,
            plannedMins: Math.round(op.setupMins + Number(op.minutesPerUnit) * qty),
          })),
        },
      },
      include: { operations: true, product: true },
    });
    await prisma.mpsEntry.update({ where: { id: e.id }, data: { woGenerated: true, status: 'RELEASED' } });
    created.push({ product: e.product.name, wo: wo.number, qty, operations: wo.operations.length });
  }
  return created;
}

/** Beban kapasitas per work center vs kapasitas (shift + kalender kerja) pada rentang tanggal. */
export async function capacityLoad(from: Date, to: Date) {
  const cal = await getCalendar();
  const workingDays = Math.max(1, workingDaysBetween(from, to, cal));
  const centers = await prisma.workCenter.findMany({ where: { isActive: true } });
  const result = [];
  for (const wc of centers) {
    const ops = await prisma.workOrderOperation.findMany({
      where: {
        workCenterId: wc.id,
        status: { not: 'DONE' },
        wo: { status: { in: ['PLANNED', 'RELEASED', 'IN_PROGRESS'] }, scheduledAt: { gte: from, lte: to } },
      },
    });
    const loadMins = ops.reduce((s, o) => s + o.plannedMins, 0);
    const dailyMins = effectiveDailyMins(wc);
    const capacityMins = dailyMins * workingDays;
    result.push({
      workCenter: wc.name, code: wc.code,
      loadMins, capacityMins, workingDays,
      shiftsPerDay: wc.shiftsPerDay, minsPerShift: wc.minsPerShift, efficiency: wc.efficiency, dailyMins,
      utilization: capacityMins ? Math.round((loadMins / capacityMins) * 100) : 0,
      operations: ops.length,
      overloaded: loadMins > capacityMins,
    });
  }
  return result;
}

/** Papan penjadwalan: WO terjadwal + ringkasan operasi. */
export async function scheduleBoard(from: Date, to: Date) {
  const wos = await prisma.workOrder.findMany({
    where: { scheduledAt: { gte: from, lte: to }, status: { in: ['PLANNED', 'RELEASED', 'IN_PROGRESS', 'DONE'] } },
    include: { product: true, operations: { include: { workCenter: true }, orderBy: { seq: 'asc' } } },
    orderBy: { scheduledAt: 'asc' },
  });
  return wos.map((wo) => ({
    id: wo.id, number: wo.number, product: wo.product.name,
    plannedQty: Number(wo.plannedQty), producedQty: Number(wo.producedQty),
    status: wo.status, scheduledAt: wo.scheduledAt,
    progress: wo.operations.length ? Math.round((wo.operations.filter((o) => o.status === 'DONE').length / wo.operations.length) * 100) : (wo.status === 'DONE' ? 100 : 0),
    operations: wo.operations.map((o) => ({ id: o.id, seq: o.seq, name: o.name, workCenter: o.workCenter?.name, workCenterId: o.workCenterId, status: o.status, plannedMins: o.plannedMins, scheduledStart: o.scheduledStart, scheduledEnd: o.scheduledEnd })),
  }));
}
