import { prisma } from '../lib/prisma.js';

// Laporan keuangan sesuai PSAK 1 (set laporan lengkap), dihitung dari General Ledger.
// Klasifikasi memakai Account.type + prefix kode akun.

const CASH_CODES = ['1-1010', '1-1020'];

interface AccountBalance { code: string; name: string; type: string; debit: number; credit: number; balance: number }

async function balances(from?: Date, to?: Date): Promise<AccountBalance[]> {
  const accounts = await prisma.account.findMany({
    include: { lines: { where: { journal: { date: { gte: from, lte: to } } } } },
    orderBy: { code: 'asc' },
  });
  return accounts.map((a) => {
    const debit = a.lines.reduce((s, l) => s + Number(l.debit), 0);
    const credit = a.lines.reduce((s, l) => s + Number(l.credit), 0);
    const debitNormal = ['ASSET', 'COGS', 'EXPENSE'].includes(a.type);
    const balance = debitNormal ? debit - credit : credit - debit;
    return { code: a.code, name: a.name, type: a.type, debit, credit, balance };
  });
}

const sum = (rows: { balance: number }[]) => rows.reduce((s, r) => s + r.balance, 0);

/** Laporan Laba Rugi (Income Statement). */
export function incomeFrom(b: AccountBalance[]) {
  const revenue = b.filter((a) => a.type === 'REVENUE');
  const cogs = b.filter((a) => a.type === 'COGS');
  const expense = b.filter((a) => a.type === 'EXPENSE');
  const totalRevenue = sum(revenue);
  const totalCogs = sum(cogs);
  const grossProfit = totalRevenue - totalCogs;
  const totalExpense = sum(expense);
  const netIncome = grossProfit - totalExpense;
  return {
    revenue: revenue.map(pick), totalRevenue,
    cogs: cogs.map(pick), totalCogs, grossProfit,
    expense: expense.map(pick), totalExpense,
    netIncome,
    grossMargin: totalRevenue ? (grossProfit / totalRevenue) * 100 : 0,
    netMargin: totalRevenue ? (netIncome / totalRevenue) * 100 : 0,
  };
}

/** Laporan Posisi Keuangan (Neraca / Balance Sheet). */
export function balanceSheetFrom(b: AccountBalance[], netIncome: number) {
  const assets = b.filter((a) => a.type === 'ASSET' && a.balance !== 0);
  const currentAssets = assets.filter((a) => a.code.startsWith('1-1'));
  const nonCurrentAssets = assets.filter((a) => !a.code.startsWith('1-1'));
  const liabilities = b.filter((a) => a.type === 'LIABILITY' && a.balance !== 0);
  const currentLiab = liabilities.filter((a) => a.code.startsWith('2-1'));
  const nonCurrentLiab = liabilities.filter((a) => !a.code.startsWith('2-1'));
  const equityAccounts = b.filter((a) => a.type === 'EQUITY' && a.balance !== 0);

  const totalAssets = sum(assets);
  const totalLiab = sum(liabilities);
  const totalEquity = sum(equityAccounts) + netIncome;
  return {
    currentAssets: currentAssets.map(pick), nonCurrentAssets: nonCurrentAssets.map(pick),
    totalCurrentAssets: sum(currentAssets), totalNonCurrentAssets: sum(nonCurrentAssets), totalAssets,
    currentLiab: currentLiab.map(pick), nonCurrentLiab: nonCurrentLiab.map(pick),
    totalCurrentLiab: sum(currentLiab), totalNonCurrentLiab: sum(nonCurrentLiab), totalLiab,
    equity: [...equityAccounts.map(pick), { code: '3-9000', name: 'Laba (Rugi) Tahun Berjalan', balance: netIncome }],
    totalEquity,
    totalLiabEquity: totalLiab + totalEquity,
    balanced: Math.abs(totalAssets - (totalLiab + totalEquity)) < 1,
  };
}

/** Laporan Perubahan Ekuitas. */
export function equityChangesFrom(b: AccountBalance[], netIncome: number) {
  const paidIn = sum(b.filter((a) => a.type === 'EQUITY'));
  return {
    opening: 0,
    contributions: paidIn,
    netIncome,
    dividends: 0,
    closing: paidIn + netIncome,
  };
}

/** Laporan Arus Kas (metode langsung, disederhanakan). */
export async function cashFlow(from?: Date, to?: Date) {
  const journals = await prisma.journalEntry.findMany({
    where: { date: { gte: from, lte: to } },
    include: { lines: { include: { account: true } } },
  });
  let operating = 0, investing = 0, financing = 0;
  for (const j of journals) {
    const cashDelta = j.lines
      .filter((l) => CASH_CODES.includes(l.account.code))
      .reduce((s, l) => s + Number(l.debit) - Number(l.credit), 0);
    if (Math.abs(cashDelta) < 0.001) continue;
    const hasEquity = j.lines.some((l) => l.account.type === 'EQUITY');
    const hasFixedAsset = j.lines.some((l) => l.account.type === 'ASSET' && l.account.code.startsWith('1-2'));
    if (hasEquity) financing += cashDelta;
    else if (hasFixedAsset) investing += cashDelta;
    else operating += cashDelta;
  }
  const netChange = operating + investing + financing;
  return { operating, investing, financing, netChange, endingCash: netChange };
}

/** Set laporan lengkap PSAK. */
export async function fullReports(from?: Date, to?: Date) {
  const b = await balances(from, to);
  const income = incomeFrom(b);
  const balanceSheet = balanceSheetFrom(b, income.netIncome);
  const equity = equityChangesFrom(b, income.netIncome);
  const cash = await cashFlow(from, to);
  return { period: { from: from ?? null, to: to ?? null }, income, balanceSheet, equity, cashFlow: cash };
}

function pick(a: AccountBalance) { return { code: a.code, name: a.name, balance: a.balance }; }

/** Catatan atas Laporan Keuangan (CALK) — struktur PSAK dengan angka aktual. */
export async function buildNotes() {
  const b = await balances();
  const income = incomeFrom(b);
  const bs = balanceSheetFrom(b, income.netIncome);
  const bal = (code: string) => b.find((a) => a.code === code)?.balance ?? 0;

  const [invAgg, arCount, apCount, empCount] = await Promise.all([
    prisma.stockItem.aggregate({ _sum: { qty: true }, where: { qty: { gt: 0 } } }),
    prisma.invoice.count({ where: { type: 'AR', status: { not: 'PAID' } } }),
    prisma.invoice.count({ where: { type: 'AP', status: { not: 'PAID' } } }),
    prisma.employee.count({ where: { isActive: true } }),
  ]);

  return {
    entity: 'PT KOKITA Food Manufacturing',
    general: [
      'Perusahaan bergerak di bidang manufaktur makanan & minuman (bumbu, sambal, dan saus).',
      'Laporan keuangan disusun sesuai Standar Akuntansi Keuangan (PSAK) yang berlaku di Indonesia.',
      'Mata uang penyajian adalah Rupiah (IDR).',
    ],
    policies: [
      { title: 'Dasar Penyusunan', body: 'Laporan keuangan disusun atas dasar akrual (accrual basis) dan konsep biaya historis, kecuali dinyatakan lain.' },
      { title: 'Pengakuan Pendapatan', body: 'Pendapatan diakui saat pengendalian barang berpindah ke pelanggan (saat pengiriman/penyerahan), sesuai PSAK 72.' },
      { title: 'Persediaan', body: 'Persediaan dinilai berdasarkan biaya perolehan dengan metode FEFO (First Expired First Out). HPP manufaktur mencakup biaya bahan baku, tenaga kerja langsung, dan overhead produksi.' },
      { title: 'Pajak', body: 'PPN dicatat sebagai PPN Masukan dan PPN Keluaran; PPN Keluaran dilaporkan melalui e-Faktur.' },
    ],
    notes: [
      { no: 1, title: 'Kas dan Setara Kas', value: bal('1-1010') + bal('1-1020'), detail: `Terdiri dari kas ${fmt(bal('1-1010'))} dan bank ${fmt(bal('1-1020'))}.` },
      { no: 2, title: 'Piutang Usaha', value: bal('1-1100'), detail: `${arCount} faktur pelanggan belum lunas.` },
      { no: 3, title: 'Persediaan', value: bal('1-1200') + bal('1-1300'), detail: `Bahan baku ${fmt(bal('1-1200'))} + barang jadi ${fmt(bal('1-1300'))}; total unit ${Number(invAgg._sum.qty ?? 0).toLocaleString('id-ID')}.` },
      { no: 4, title: 'Utang Usaha', value: bal('2-1000'), detail: `${apCount} tagihan pemasok belum dibayar.` },
      { no: 5, title: 'Perpajakan', value: bal('2-1100') - bal('1-1500'), detail: `PPN Keluaran ${fmt(bal('2-1100'))} dikurangi PPN Masukan ${fmt(bal('1-1500'))}.` },
      { no: 6, title: 'Ekuitas', value: bs.totalEquity, detail: `Modal disetor ${fmt(bal('3-1000'))} + laba tahun berjalan ${fmt(income.netIncome)}.` },
      { no: 7, title: 'Pendapatan', value: income.totalRevenue, detail: 'Penjualan produk ke distributor, HORECA, dan ritel.' },
      { no: 8, title: 'Beban Pokok Penjualan', value: income.totalCogs, detail: 'HPP manufaktur (bahan + TKL + overhead).' },
      { no: 9, title: 'Beban Tenaga Kerja', value: bal('5-2000'), detail: `${empCount} karyawan aktif; gaji tenaga kerja langsung terserap ke HPP produksi.` },
    ],
  };
}

function fmt(n: number) { return 'Rp ' + Math.round(n).toLocaleString('id-ID'); }
