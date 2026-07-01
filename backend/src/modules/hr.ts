import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { ok, created, HttpError } from '../lib/http.js';
import { audit } from '../lib/audit.js';
import { nextNumber } from '../lib/sequence.js';
import { requirePermission, type AuthedRequest } from '../middleware/auth.js';
import { postJournal } from '../services/accounting.js';

export const hrRouter = Router();

const HOURS_PER_MONTH = 173; // basis upah per jam (UU: 173 jam/bulan)
const OVERTIME_MULTIPLIER = 1.5;

/**
 * Generate payroll for a period (e.g. "2026-06").
 * Lembur diambil dari absensi. Gaji Direct Labor diposting ke akun Biaya Tenaga
 * Kerja Langsung (5-2000) — akun yang sama yang diserap ke WIP saat produksi,
 * sehingga biaya tenaga kerja mengalir ke HPP manufaktur.
 */
hrRouter.post('/payroll/generate', requirePermission('hr.payroll.create'), async (req: AuthedRequest, res) => {
  const period: string = req.body.period;
  if (!/^\d{4}-\d{2}$/.test(period ?? '')) throw new HttpError(422, 'period wajib format YYYY-MM, mis. 2026-06');

  const existing = await prisma.payroll.findFirst({ where: { period } });
  if (existing) throw new HttpError(400, `Payroll periode ${period} sudah pernah digenerate`);

  const [year, month] = period.split('-').map(Number);
  const start = new Date(year, month - 1, 1);
  const end = new Date(year, month, 1);

  const employees = await prisma.employee.findMany({ where: { isActive: true } });
  if (!employees.length) throw new HttpError(400, 'Belum ada karyawan aktif');

  let directLaborTotal = 0;
  let indirectTotal = 0;
  const payslips: any[] = [];

  for (const emp of employees) {
    const att = await prisma.attendance.aggregate({
      where: { employeeId: emp.id, date: { gte: start, lt: end } },
      _sum: { overtimeHours: true },
    });
    const base = Number(emp.baseSalary);
    const hourly = base / HOURS_PER_MONTH;
    const otHours = Number(att._sum.overtimeHours ?? 0);
    const overtime = Math.round(hourly * OVERTIME_MULTIPLIER * otHours);
    const deductions = Math.round(base * 0.01); // contoh potongan BPJS 1%
    const net = base + overtime - deductions;

    const number = await nextNumber('PRL');
    const slip = await prisma.payroll.create({
      data: { number, employeeId: emp.id, period, base, overtime, deductions, net },
    });
    payslips.push({ ...slip, employee: emp.name, otHours });
    if (emp.isDirectLabor) directLaborTotal += net; else indirectTotal += net;
  }

  const journalLines: any[] = [];
  if (directLaborTotal > 0) journalLines.push({ accountCode: '5-2000', debit: directLaborTotal, memo: 'Gaji Tenaga Kerja Langsung' });
  if (indirectTotal > 0) journalLines.push({ accountCode: '6-1000', debit: indirectTotal, memo: 'Gaji tidak langsung' });
  const grand = directLaborTotal + indirectTotal;
  journalLines.push({ accountCode: '1-1020', credit: grand, memo: `Pembayaran gaji ${period}` });
  await postJournal({ memo: `Payroll ${period}`, refType: 'PAYROLL', refId: period, lines: journalLines });

  await audit(req, 'GENERATE', 'payroll', period, { count: payslips.length, directLaborTotal });
  created(res, { period, count: payslips.length, directLaborTotal, indirectTotal, payslips });
});

/** Quick attendance clock helper for testing/ops. */
hrRouter.post('/attendance/bulk', requirePermission('hr.attendance.create'), async (req: AuthedRequest, res) => {
  const rows: { employeeId: string; date: string; overtimeHours?: number; status?: string }[] = req.body.rows ?? [];
  const created = await prisma.attendance.createMany({
    data: rows.map((r) => ({ employeeId: r.employeeId, date: new Date(r.date), overtimeHours: r.overtimeHours ?? 0, status: r.status ?? 'PRESENT' })),
  });
  await audit(req, 'CREATE', 'attendance', undefined, { count: created.count });
  ok(res, created);
});
