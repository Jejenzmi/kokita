import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

// Idempotent — aman dijalankan berkali-kali (termasuk di produksi).
async function main() {
  console.log('🏭 Seeding PPIC (work centers, routing, forecast, MPS)...');

  const machines = await prisma.machine.findMany();
  const mByCode = new Map(machines.map((m) => [m.code, m.id]));

  // [code, name, machine, shiftsPerDay, minsPerShift, efficiency%]
  const centers: [string, string, string | null, number, number, number][] = [
    ['GILING', 'Stasiun Penggilingan', 'GL-01', 1, 480, 90],
    ['MIXING', 'Stasiun Pencampuran', 'MX-01', 1, 480, 88],
    ['FILLING', 'Stasiun Pengisian', 'FL-01', 2, 480, 78],  // 2 shift (bottleneck)
    ['STERIL', 'Stasiun Sterilisasi', 'AC-01', 2, 480, 94],
    ['LABEL', 'Stasiun Pelabelan', null, 1, 480, 95],
  ];
  const wcByCode = new Map<string, string>();
  for (const [code, name, machineCode, shifts, mins, eff] of centers) {
    const data = { name, machineId: machineCode ? mByCode.get(machineCode) : null, shiftsPerDay: shifts, minsPerShift: mins, efficiency: eff, shiftStartHour: 7, dailyCapacityMins: shifts * mins };
    const wc = await prisma.workCenter.upsert({ where: { code }, update: data, create: { code, ...data } });
    wcByCode.set(code, wc.id);
  }

  // Kalender kerja: Senin–Sabtu (0=Minggu libur) + hari libur nasional contoh
  await prisma.setting.upsert({ where: { key: 'ppc.workingWeekdays' }, update: {}, create: { key: 'ppc.workingWeekdays', value: [1, 2, 3, 4, 5, 6] } });
  const year = new Date().getFullYear();
  for (const [m, d, name] of [[8, 17, 'HUT Kemerdekaan RI'], [12, 25, 'Hari Natal']] as [number, number, string][]) {
    const date = new Date(Date.UTC(year, m - 1, d));
    await prisma.holiday.upsert({ where: { date }, update: { name }, create: { date, name } });
  }

  // Routing untuk BOM sambal (jika belum ada)
  const bom = await prisma.bom.findFirst({ where: { code: { startsWith: 'BOM-SAMBAL340' } } });
  if (bom) {
    const existing = await prisma.routingOperation.count({ where: { bomId: bom.id } });
    if (existing === 0) {
      const steps: [number, string, string, number, number][] = [
        [1, 'Penggilingan Cabai & Bawang', 'GILING', 0.05, 30],
        [2, 'Pencampuran & Pemasakan', 'MIXING', 0.04, 25],
        [3, 'Pengisian ke Botol', 'FILLING', 0.10, 15],
        [4, 'Sterilisasi (Pasteurisasi)', 'STERIL', 0.08, 45],
        [5, 'Pelabelan & Pengemasan', 'LABEL', 0.05, 10],
      ];
      await prisma.routingOperation.createMany({
        data: steps.map(([seq, name, wc, mpu, setup]) => ({ bomId: bom.id, seq, name, workCenterId: wcByCode.get(wc)!, minutesPerUnit: mpu, setupMins: setup })),
      });
      console.log('  ✓ Routing 5 operasi ditambahkan ke', bom.code);
    } else {
      console.log('  • Routing sudah ada, dilewati');
    }
  }

  // Forecast + MPS contoh untuk bulan depan
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  const period = `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}`;
  const fgs = await prisma.product.findMany({ where: { type: 'FINISHED_GOOD', isActive: true } });
  for (const fg of fgs) {
    const qty = fg.sku === 'FG-SAMBAL340' ? 5000 : fg.sku === 'FG-SAUSTOMAT' ? 3000 : 1500;
    await prisma.forecast.upsert({
      where: { productId_period: { productId: fg.id, period } },
      update: {}, create: { productId: fg.id, period, qty, method: 'MANUAL' },
    });
    await prisma.mpsEntry.upsert({
      where: { productId_period: { productId: fg.id, period } },
      update: {}, create: { productId: fg.id, period, plannedQty: qty, source: 'FORECAST', status: 'DRAFT', scheduledAt: next },
    });
  }
  console.log(`  ✓ Forecast & MPS periode ${period} untuk ${fgs.length} produk`);
  console.log('✅ PPIC seed selesai');
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
