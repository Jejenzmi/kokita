import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { Card, Button, Spinner, fmtMoney, fmtNumber } from '../components/ui';
import { Header } from './ResourcePage';
import { ALL_ITEMS } from '../lib/catalog';
import { printStatement } from '../lib/export';

type Tab = 'income' | 'balance' | 'equity' | 'cashflow' | 'notes' | 'ledger' | 'tb' | 'journals';
const TABS: [Tab, string][] = [
  ['income', 'Laba Rugi'], ['balance', 'Neraca'], ['equity', 'Perubahan Ekuitas'],
  ['cashflow', 'Arus Kas'], ['notes', 'CALK'], ['ledger', 'Buku Besar'], ['tb', 'Neraca Saldo'], ['journals', 'Jurnal'],
];

export default function Finance() {
  const item = ALL_ITEMS.find((i) => i.path === '/finance')!;
  const [tab, setTab] = useState<Tab>('income');
  const reports = useQuery({ queryKey: ['reports'], queryFn: async () => (await api.get('/finance/reports')).data.data });
  const tb = useQuery({ queryKey: ['tb'], queryFn: async () => (await api.get('/finance/trial-balance')).data.data as any[], enabled: tab === 'tb' });
  const je = useQuery({ queryKey: ['je'], queryFn: async () => (await api.get('/finance/journals')).data.data as any[], enabled: tab === 'journals' });

  const today = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' });

  return (
    <div className="animate-fadeup">
      <Header item={item} subtitle="Laporan keuangan lengkap sesuai PSAK — ditarik real-time dari General Ledger" />
      <div className="mb-4 flex flex-wrap gap-2">
        {TABS.map(([t, label]) => <TabBtn key={t} active={tab === t} onClick={() => setTab(t)}>{label}</TabBtn>)}
      </div>

      {(tab === 'income' || tab === 'balance' || tab === 'equity' || tab === 'cashflow') && (
        reports.isLoading ? <Spinner /> : (
          <>
            {tab === 'income' && <Income d={reports.data.income} today={today} />}
            {tab === 'balance' && <Balance d={reports.data.balanceSheet} today={today} />}
            {tab === 'equity' && <Equity d={reports.data.equity} today={today} />}
            {tab === 'cashflow' && <CashFlow d={reports.data.cashFlow} today={today} />}
          </>
        )
      )}

      {tab === 'notes' && (reports.isLoading ? <Spinner /> : <Notes today={today} />)}
      {tab === 'ledger' && <Ledger today={today} />}
      {tab === 'tb' && (tb.isLoading ? <Spinner /> : <TrialBalance rows={tb.data ?? []} />)}
      {tab === 'journals' && (je.isLoading ? <Spinner /> : <Journals rows={je.data ?? []} />)}
    </div>
  );
}

function Notes({ today }: { today: string }) {
  const { data, isLoading } = useQuery({ queryKey: ['notes'], queryFn: async () => (await api.get('/finance/notes')).data.data });
  if (isLoading) return <Spinner />;
  const d = data;
  const print = () => printStatement('CATATAN ATAS LAPORAN KEUANGAN', `${d.entity} — per ${today}`, `
    <h3>1. Umum</h3><ul>${d.general.map((g: string) => `<li>${g}</li>`).join('')}</ul>
    <h3>2. Kebijakan Akuntansi</h3>${d.policies.map((p: any) => `<p><b>${p.title}.</b> ${p.body}</p>`).join('')}
    <h3>3. Catatan atas Pos-pos Laporan Keuangan</h3>
    <table>${d.notes.map((n: any) => `<tr class="tot"><td>${n.no}. ${n.title}</td><td class="r">${fmtMoney(n.value)}</td></tr><tr><td class="ind" colspan="2">${n.detail}</td></tr>`).join('')}</table>`);
  return (
    <Card className="mx-auto max-w-3xl p-6">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-bold text-slate-800">Catatan atas Laporan Keuangan (CALK)</h3>
        <Button variant="ghost" onClick={print}>🖨 Cetak PDF</Button>
      </div>
      <div className="space-y-4 text-sm">
        <div><div className="mb-1 font-bold text-chili-700">1. Umum</div><ul className="list-disc pl-5 text-slate-600">{d.general.map((g: string, i: number) => <li key={i}>{g}</li>)}</ul></div>
        <div><div className="mb-1 font-bold text-chili-700">2. Kebijakan Akuntansi</div>{d.policies.map((p: any, i: number) => <p key={i} className="mb-1 text-slate-600"><b className="text-slate-700">{p.title}.</b> {p.body}</p>)}</div>
        <div><div className="mb-2 font-bold text-chili-700">3. Catatan atas Pos-pos Laporan Keuangan</div>
          <div className="divide-y divide-slate-100">
            {d.notes.map((n: any) => (
              <div key={n.no} className="py-2">
                <div className="flex justify-between font-medium text-slate-700"><span>{n.no}. {n.title}</span><span>{fmtMoney(n.value)}</span></div>
                <div className="text-xs text-slate-400">{n.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}

function Ledger({ today }: { today: string }) {
  const accounts = useQuery({ queryKey: ['accountsAll'], queryFn: async () => (await api.get('/accounts', { params: { take: 100 } })).data.data as any[] });
  const [accountId, setAccountId] = useState('');
  const ledger = useQuery({ queryKey: ['ledger', accountId], queryFn: async () => (await api.get('/finance/ledger', { params: accountId ? { accountId } : {} })).data.data, enabled: accounts.isSuccess });
  const print = () => {
    if (!ledger.data) return;
    printStatement('BUKU BESAR', `${ledger.data.account.code} · ${ledger.data.account.name} — per ${today}`,
      `<table><tr class="sec"><td>Tanggal</td><td>Keterangan</td><td class="r">Debit</td><td class="r">Kredit</td><td class="r">Saldo</td></tr>
      ${ledger.data.rows.map((r: any) => `<tr><td>${new Date(r.date).toLocaleDateString('id-ID')}</td><td>${r.number} — ${r.memo ?? ''}</td><td class="r">${r.debit ? fmtMoney(r.debit) : ''}</td><td class="r">${r.credit ? fmtMoney(r.credit) : ''}</td><td class="r">${fmtMoney(r.balance)}</td></tr>`).join('')}
      <tr class="grand"><td colspan="4">Saldo Akhir</td><td class="r">${fmtMoney(ledger.data.ending)}</td></tr></table>`);
  };
  return (
    <Card className="overflow-hidden">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 p-4">
        <select className="rounded-xl border border-slate-200 px-3 py-2 text-sm" value={accountId} onChange={(e) => setAccountId(e.target.value)}>
          <option value="">— pilih akun —</option>
          {(accounts.data ?? []).map((a) => <option key={a.id} value={a.id}>{a.code} · {a.name}</option>)}
        </select>
        {ledger.data && <Button variant="ghost" className="ml-auto" onClick={print}>🖨 Cetak PDF</Button>}
      </div>
      {ledger.isLoading ? <Spinner /> : ledger.data && (
        <table className="w-full text-sm">
          <thead><tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-400">
            <th className="px-4 py-3">Tanggal</th><th className="px-4 py-3">Keterangan</th><th className="px-4 py-3 text-right">Debit</th><th className="px-4 py-3 text-right">Kredit</th><th className="px-4 py-3 text-right">Saldo</th>
          </tr></thead>
          <tbody>
            {ledger.data.rows.map((r: any, i: number) => (
              <tr key={i} className="border-b border-slate-100">
                <td className="px-4 py-2.5 text-slate-500">{new Date(r.date).toLocaleDateString('id-ID')}</td>
                <td className="px-4 py-2.5"><span className="font-mono text-xs text-slate-400">{r.number}</span> <span className="text-slate-600">{r.memo}</span></td>
                <td className="px-4 py-2.5 text-right">{r.debit ? fmtMoney(r.debit) : '—'}</td>
                <td className="px-4 py-2.5 text-right">{r.credit ? fmtMoney(r.credit) : '—'}</td>
                <td className="px-4 py-2.5 text-right font-semibold text-slate-800">{fmtMoney(r.balance)}</td>
              </tr>
            ))}
            <tr className="bg-slate-50 font-bold"><td className="px-4 py-3" colSpan={4}>Saldo Akhir</td><td className="px-4 py-3 text-right">{fmtMoney(ledger.data.ending)}</td></tr>
          </tbody>
        </table>
      )}
    </Card>
  );
}

function TabBtn({ active, onClick, children }: any) {
  return <button onClick={onClick} className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${active ? 'bg-chili-600 text-white shadow' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}>{children}</button>;
}

const Money = ({ v, bold }: { v: number; bold?: boolean }) => <span className={bold ? 'font-bold' : ''}>{fmtMoney(v)}</span>;

function Line({ label, value, indent, section, total, grand }: { label: string; value?: number; indent?: boolean; section?: boolean; total?: boolean; grand?: boolean }) {
  return (
    <div className={`flex justify-between px-4 py-2 text-sm ${section ? 'bg-chili-50 font-bold text-chili-800' : ''} ${total ? 'border-t border-slate-200 font-semibold' : ''} ${grand ? 'border-y-2 border-chili-500 font-black text-slate-900' : ''} ${indent ? 'pl-8 text-slate-600' : ''}`}>
      <span>{label}</span>{value !== undefined && <span>{fmtMoney(value)}</span>}
    </div>
  );
}

function StmtCard({ title, onPrint, children }: { title: string; onPrint: () => void; children: any }) {
  return (
    <Card className="mx-auto max-w-3xl overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
        <h3 className="font-bold text-slate-800">{title}</h3>
        <Button variant="ghost" onClick={onPrint}>🖨 Cetak PDF</Button>
      </div>
      <div className="divide-y divide-slate-50">{children}</div>
    </Card>
  );
}

const rowsHtml = (items: { label: string; value: number; cls?: string }[]) =>
  items.map((i) => `<tr class="${i.cls ?? ''}"><td class="${i.cls?.includes('sec') || i.cls?.includes('tot') || i.cls?.includes('grand') ? '' : 'ind'}">${i.label}</td><td class="r">${i.value !== undefined ? fmtMoney(i.value) : ''}</td></tr>`).join('');

function Income({ d, today }: any) {
  const print = () => printStatement('LAPORAN LABA RUGI', `Untuk periode yang berakhir ${today}`, `<table>${rowsHtml([
    { label: 'PENDAPATAN', value: undefined as any, cls: 'sec' },
    ...d.revenue.map((r: any) => ({ label: r.name, value: r.balance })),
    { label: 'Total Pendapatan', value: d.totalRevenue, cls: 'tot' },
    { label: 'BEBAN POKOK PENJUALAN (HPP)', value: undefined as any, cls: 'sec' },
    ...d.cogs.map((r: any) => ({ label: r.name, value: r.balance })),
    { label: 'Total HPP', value: d.totalCogs, cls: 'tot' },
    { label: 'LABA BRUTO', value: d.grossProfit, cls: 'grand' },
    { label: 'BEBAN OPERASIONAL', value: undefined as any, cls: 'sec' },
    ...d.expense.map((r: any) => ({ label: r.name, value: r.balance })),
    { label: 'Total Beban Operasional', value: d.totalExpense, cls: 'tot' },
    { label: 'LABA (RUGI) BERSIH', value: d.netIncome, cls: 'grand' },
  ])}</table>`);
  return (
    <StmtCard title="Laporan Laba Rugi" onPrint={print}>
      <Line label="PENDAPATAN" section />
      {d.revenue.map((r: any) => <Line key={r.code} label={r.name} value={r.balance} indent />)}
      <Line label="Total Pendapatan" value={d.totalRevenue} total />
      <Line label="BEBAN POKOK PENJUALAN (HPP)" section />
      {d.cogs.map((r: any) => <Line key={r.code} label={r.name} value={r.balance} indent />)}
      <Line label="Total HPP" value={d.totalCogs} total />
      <Line label="LABA BRUTO" value={d.grossProfit} grand />
      <Line label="BEBAN OPERASIONAL" section />
      {d.expense.map((r: any) => <Line key={r.code} label={r.name} value={r.balance} indent />)}
      <Line label="Total Beban Operasional" value={d.totalExpense} total />
      <Line label="LABA (RUGI) BERSIH" value={d.netIncome} grand />
      <div className="flex gap-4 px-4 py-2 text-xs text-slate-400"><span>Margin Bruto: {fmtNumber(d.grossMargin)}%</span><span>Margin Bersih: {fmtNumber(d.netMargin)}%</span></div>
    </StmtCard>
  );
}

function Balance({ d, today }: any) {
  const print = () => printStatement('LAPORAN POSISI KEUANGAN (NERACA)', `Per ${today}`, `<table>${rowsHtml([
    { label: 'ASET', value: undefined as any, cls: 'sec' },
    { label: 'Aset Lancar', value: undefined as any, cls: 'sec' },
    ...d.currentAssets.map((r: any) => ({ label: r.name, value: r.balance })),
    { label: 'Total Aset Lancar', value: d.totalCurrentAssets, cls: 'tot' },
    ...(d.nonCurrentAssets.length ? [{ label: 'Aset Tidak Lancar', value: undefined as any, cls: 'sec' }, ...d.nonCurrentAssets.map((r: any) => ({ label: r.name, value: r.balance })), { label: 'Total Aset Tidak Lancar', value: d.totalNonCurrentAssets, cls: 'tot' }] : []),
    { label: 'TOTAL ASET', value: d.totalAssets, cls: 'grand' },
    { label: 'LIABILITAS', value: undefined as any, cls: 'sec' },
    ...d.currentLiab.map((r: any) => ({ label: r.name, value: r.balance })),
    { label: 'Total Liabilitas', value: d.totalLiab, cls: 'tot' },
    { label: 'EKUITAS', value: undefined as any, cls: 'sec' },
    ...d.equity.map((r: any) => ({ label: r.name, value: r.balance })),
    { label: 'Total Ekuitas', value: d.totalEquity, cls: 'tot' },
    { label: 'TOTAL LIABILITAS & EKUITAS', value: d.totalLiabEquity, cls: 'grand' },
  ])}</table>`);
  return (
    <StmtCard title="Laporan Posisi Keuangan (Neraca)" onPrint={print}>
      <Line label="ASET" section />
      <Line label="Aset Lancar" section />
      {d.currentAssets.map((r: any) => <Line key={r.code} label={r.name} value={r.balance} indent />)}
      <Line label="Total Aset Lancar" value={d.totalCurrentAssets} total />
      {d.nonCurrentAssets.length > 0 && <>
        <Line label="Aset Tidak Lancar" section />
        {d.nonCurrentAssets.map((r: any) => <Line key={r.code} label={r.name} value={r.balance} indent />)}
        <Line label="Total Aset Tidak Lancar" value={d.totalNonCurrentAssets} total />
      </>}
      <Line label="TOTAL ASET" value={d.totalAssets} grand />
      <Line label="LIABILITAS" section />
      {d.currentLiab.map((r: any) => <Line key={r.code} label={r.name} value={r.balance} indent />)}
      <Line label="Total Liabilitas" value={d.totalLiab} total />
      <Line label="EKUITAS" section />
      {d.equity.map((r: any) => <Line key={r.code} label={r.name} value={r.balance} indent />)}
      <Line label="Total Ekuitas" value={d.totalEquity} total />
      <Line label="TOTAL LIABILITAS & EKUITAS" value={d.totalLiabEquity} grand />
      <div className={`px-4 py-2 text-center text-xs font-semibold ${d.balanced ? 'text-green-600' : 'text-red-600'}`}>{d.balanced ? '✓ Seimbang (Aset = Liabilitas + Ekuitas)' : '⚠ Tidak seimbang'}</div>
    </StmtCard>
  );
}

function Equity({ d, today }: any) {
  const print = () => printStatement('LAPORAN PERUBAHAN EKUITAS', `Untuk periode yang berakhir ${today}`, `<table>${rowsHtml([
    { label: 'Saldo Awal Ekuitas', value: d.opening, cls: 'tot' },
    { label: 'Setoran Modal', value: d.contributions },
    { label: 'Laba (Rugi) Tahun Berjalan', value: d.netIncome },
    { label: 'Dividen', value: -d.dividends },
    { label: 'Saldo Akhir Ekuitas', value: d.closing, cls: 'grand' },
  ])}</table>`);
  return (
    <StmtCard title="Laporan Perubahan Ekuitas" onPrint={print}>
      <Line label="Saldo Awal Ekuitas" value={d.opening} total />
      <Line label="Setoran Modal" value={d.contributions} indent />
      <Line label="Laba (Rugi) Tahun Berjalan" value={d.netIncome} indent />
      <Line label="Dividen" value={-d.dividends} indent />
      <Line label="Saldo Akhir Ekuitas" value={d.closing} grand />
    </StmtCard>
  );
}

function CashFlow({ d, today }: any) {
  const print = () => printStatement('LAPORAN ARUS KAS', `Metode Langsung — untuk periode yang berakhir ${today}`, `<table>${rowsHtml([
    { label: 'Arus Kas dari Aktivitas Operasi', value: d.operating, cls: 'tot' },
    { label: 'Arus Kas dari Aktivitas Investasi', value: d.investing, cls: 'tot' },
    { label: 'Arus Kas dari Aktivitas Pendanaan', value: d.financing, cls: 'tot' },
    { label: 'KENAIKAN (PENURUNAN) KAS BERSIH', value: d.netChange, cls: 'grand' },
    { label: 'Kas & Setara Kas Akhir Periode', value: d.endingCash, cls: 'grand' },
  ])}</table>`);
  return (
    <StmtCard title="Laporan Arus Kas (Metode Langsung)" onPrint={print}>
      <Line label="Arus Kas dari Aktivitas Operasi" value={d.operating} total />
      <Line label="Arus Kas dari Aktivitas Investasi" value={d.investing} total />
      <Line label="Arus Kas dari Aktivitas Pendanaan" value={d.financing} total />
      <Line label="KENAIKAN (PENURUNAN) KAS BERSIH" value={d.netChange} grand />
      <Line label="Kas & Setara Kas Akhir Periode" value={d.endingCash} grand />
    </StmtCard>
  );
}

function TrialBalance({ rows }: { rows: any[] }) {
  const td = rows.reduce((s, a) => s + a.debit, 0), tc = rows.reduce((s, a) => s + a.credit, 0);
  return (
    <Card className="overflow-hidden">
      <table className="w-full text-sm">
        <thead><tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-400">
          <th className="px-4 py-3">Kode</th><th className="px-4 py-3">Akun</th><th className="px-4 py-3">Tipe</th><th className="px-4 py-3 text-right">Debit</th><th className="px-4 py-3 text-right">Kredit</th><th className="px-4 py-3 text-right">Saldo</th>
        </tr></thead>
        <tbody>
          {rows.map((a) => (
            <tr key={a.code} className="border-b border-slate-100">
              <td className="px-4 py-3 font-mono text-xs text-slate-500">{a.code}</td><td className="px-4 py-3 font-medium text-slate-700">{a.name}</td>
              <td className="px-4 py-3"><span className="rounded bg-slate-100 px-2 py-0.5 text-xs">{a.type}</span></td>
              <td className="px-4 py-3 text-right">{a.debit ? fmtMoney(a.debit) : '—'}</td><td className="px-4 py-3 text-right">{a.credit ? fmtMoney(a.credit) : '—'}</td>
              <td className="px-4 py-3 text-right font-semibold">{fmtMoney(a.balance)}</td>
            </tr>
          ))}
          <tr className="bg-slate-50 font-bold"><td className="px-4 py-3" colSpan={3}>TOTAL</td><td className="px-4 py-3 text-right">{fmtMoney(td)}</td><td className="px-4 py-3 text-right">{fmtMoney(tc)}</td><td className="px-4 py-3 text-right">{Math.abs(td - tc) < 1 ? '✓' : '⚠'}</td></tr>
        </tbody>
      </table>
    </Card>
  );
}

function Journals({ rows }: { rows: any[] }) {
  return (
    <div className="space-y-3">
      {rows.map((j) => (
        <Card key={j.id} className="p-4">
          <div className="mb-2 flex items-center justify-between">
            <div><span className="font-mono text-xs text-slate-400">{j.number}</span> <span className="font-semibold text-slate-700">{j.memo}</span></div>
            <span className="text-xs text-slate-400">{new Date(j.date).toLocaleDateString('id-ID')}</span>
          </div>
          <table className="w-full text-sm"><tbody>
            {j.lines.map((l: any) => (
              <tr key={l.id} className="border-t border-slate-50">
                <td className="py-1.5 text-slate-600">{l.account.code} · {l.account.name}</td>
                <td className="py-1.5 text-right text-slate-700">{Number(l.debit) ? fmtMoney(l.debit) : ''}</td>
                <td className="py-1.5 text-right text-slate-700">{Number(l.credit) ? fmtMoney(l.credit) : ''}</td>
              </tr>
            ))}
          </tbody></table>
        </Card>
      ))}
    </div>
  );
}
