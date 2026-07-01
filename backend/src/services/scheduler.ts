import { prisma } from '../lib/prisma.js';

// ───────────────────────── Kalender kerja ─────────────────────────
export interface Calendar { workingWeekdays: number[]; holidays: Set<string> }

const isoDate = (d: Date) => d.toISOString().slice(0, 10);

export async function getCalendar(): Promise<Calendar> {
  const setting = await prisma.setting.findUnique({ where: { key: 'ppc.workingWeekdays' } });
  const workingWeekdays = (setting?.value as number[] | undefined) ?? [1, 2, 3, 4, 5, 6]; // Sen–Sab
  const holidays = await prisma.holiday.findMany();
  return { workingWeekdays, holidays: new Set(holidays.map((h) => isoDate(h.date))) };
}

export function isWorkingDay(d: Date, cal: Calendar): boolean {
  return cal.workingWeekdays.includes(d.getUTCDay()) && !cal.holidays.has(isoDate(d));
}

export function workingDaysBetween(from: Date, to: Date, cal: Calendar): number {
  let n = 0;
  const cur = new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), from.getUTCDate()));
  const end = new Date(Date.UTC(to.getUTCFullYear(), to.getUTCMonth(), to.getUTCDate()));
  for (let i = 0; i < 1000 && cur <= end; i++) {
    if (isWorkingDay(cur, cal)) n++;
    cur.setUTCDate(cur.getUTCDate() + 1);
  }
  return n;
}

function dayStart(d: Date, hour: number): Date {
  const s = new Date(d);
  s.setUTCHours(hour, 0, 0, 0);
  return s;
}
function nextDayStart(d: Date, hour: number): Date {
  const n = new Date(d);
  n.setUTCDate(n.getUTCDate() + 1);
  n.setUTCHours(hour, 0, 0, 0);
  return n;
}

/** Titik mulai kerja terdekat ≥ from di dalam jendela hari kerja. */
export function nextWorkingStart(from: Date, dailyMins: number, startHour: number, cal: Calendar): Date {
  let cur = new Date(from);
  for (let i = 0; i < 730; i++) {
    if (isWorkingDay(cur, cal)) {
      const s = dayStart(cur, startHour);
      const e = new Date(s.getTime() + dailyMins * 60000);
      if (cur < s) return s;
      if (cur < e) return cur;
    }
    cur = nextDayStart(cur, startHour);
  }
  return from;
}

/** Konsumsi `minutes` mulai dari `start`, hanya di jendela hari kerja → datetime selesai. */
export function allocate(start: Date, minutes: number, dailyMins: number, startHour: number, cal: Calendar): Date {
  let cur = nextWorkingStart(start, dailyMins, startHour, cal);
  let remaining = Math.max(0, minutes);
  for (let guard = 0; guard < 5000 && remaining > 0; guard++) {
    if (!isWorkingDay(cur, cal)) { cur = nextWorkingStart(nextDayStart(cur, startHour), dailyMins, startHour, cal); continue; }
    const s = dayStart(cur, startHour);
    const e = new Date(s.getTime() + dailyMins * 60000);
    if (cur < s) cur = s;
    if (cur >= e) { cur = nextWorkingStart(nextDayStart(cur, startHour), dailyMins, startHour, cal); continue; }
    const availMins = (e.getTime() - cur.getTime()) / 60000;
    const use = Math.min(availMins, remaining);
    cur = new Date(cur.getTime() + use * 60000);
    remaining -= use;
  }
  return cur;
}

export function effectiveDailyMins(wc: { shiftsPerDay: number; minsPerShift: number; efficiency: number }): number {
  return Math.round(wc.shiftsPerDay * wc.minsPerShift * (wc.efficiency / 100));
}

/**
 * Finite-capacity list scheduler:
 *  - urut operasi berdasarkan jadwal WO → nomor WO → seq (prioritas),
 *  - hormati PRESEDENSI routing (op seq berikut menunggu op sebelumnya di WO yang sama),
 *  - hormati KAPASITAS mesin (tiap work center memproses satu operasi pada satu waktu),
 *  - lewati hari libur/non-kerja & batasi ke jam shift.
 * Menyimpan scheduledStart/scheduledEnd tiap operasi.
 */
export async function runFiniteSchedule(fromDate: Date) {
  const cal = await getCalendar();
  const centers = await prisma.workCenter.findMany({ where: { isActive: true } });
  const wcState = new Map(centers.map((c) => [c.id, { wc: c, availableFrom: new Date(fromDate) }]));

  const ops = await prisma.workOrderOperation.findMany({
    where: { status: { not: 'DONE' }, wo: { status: { in: ['PLANNED', 'RELEASED', 'IN_PROGRESS'] } } },
    include: { wo: true },
  });
  ops.sort((a, b) => {
    const sa = a.wo.scheduledAt?.getTime() ?? Number.MAX_SAFE_INTEGER;
    const sb = b.wo.scheduledAt?.getTime() ?? Number.MAX_SAFE_INTEGER;
    if (sa !== sb) return sa - sb;
    if (a.wo.number !== b.wo.number) return a.wo.number.localeCompare(b.wo.number);
    return a.seq - b.seq;
  });

  const woReady = new Map<string, Date>();
  const updates: { id: string; start: Date; end: Date }[] = [];

  for (const op of ops) {
    if (!op.workCenterId) continue;
    const st = wcState.get(op.workCenterId);
    if (!st) continue;
    const dailyMins = Math.max(1, effectiveDailyMins(st.wc));
    const earliest = new Date(Math.max(
      st.availableFrom.getTime(),
      woReady.get(op.woId)?.getTime() ?? fromDate.getTime(),
      fromDate.getTime(),
    ));
    const start = nextWorkingStart(earliest, dailyMins, st.wc.shiftStartHour, cal);
    const end = allocate(start, op.plannedMins, dailyMins, st.wc.shiftStartHour, cal);
    st.availableFrom = end;
    woReady.set(op.woId, end);
    updates.push({ id: op.id, start, end });
  }

  await prisma.$transaction(updates.map((u) => prisma.workOrderOperation.update({ where: { id: u.id }, data: { scheduledStart: u.start, scheduledEnd: u.end } })));
  return { scheduled: updates.length, horizonStart: fromDate };
}
