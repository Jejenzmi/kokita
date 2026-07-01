import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { api, apiError } from '../lib/api';
import { Card, Button, fmtNumber, fmtDate, StatusBadge } from '../components/ui';
import { Header } from './ResourcePage';
import { ALL_ITEMS } from '../lib/catalog';
import { useAuth } from '../store/auth';

export default function Recall() {
  const item = ALL_ITEMS.find((i) => i.path === '/recall')!;
  const can = useAuth((s) => s.can);
  const [batch, setBatch] = useState('WO-SAMBAL-001');
  const [trace, setTrace] = useState<any | null>(null);
  const [err, setErr] = useState('');

  const run = useMutation({
    mutationFn: async () => (await api.get(`/advanced/recall/trace/${encodeURIComponent(batch)}`)).data.data,
    onSuccess: (d) => { setTrace(d); setErr(''); }, onError: (e) => { setErr(apiError(e)); setTrace(null); },
  });
  const mock = useMutation({
    mutationFn: async () => (await api.post('/advanced/recall/mock', { batchNo: batch, reason: 'Simulasi penarikan produk' })).data.data,
    onSuccess: (d) => setTrace(d.trace),
    onError: (e) => setErr(apiError(e)),
  });

  return (
    <div className="animate-fadeup">
      <Header item={item} subtitle="Lacak jejak satu batch dalam hitungan detik — produksi, gudang, hingga pelanggan" />
      <Card className="mb-5 p-5">
        <div className="flex flex-wrap items-end gap-3">
          <label className="flex-1"><span className="mb-1 block text-sm font-medium text-slate-600">Nomor Batch / Lot</span>
            <input value={batch} onChange={(e) => setBatch(e.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-2 text-sm outline-none focus:border-chili-400" placeholder="mis. WO-SAMBAL-001" /></label>
          <Button onClick={() => run.mutate()} disabled={run.isPending}>🔍 Lacak Batch</Button>
          {can('recall.trigger') && <Button variant="danger" onClick={() => mock.mutate()} disabled={mock.isPending}>🚨 Picu Mock Recall</Button>}
        </div>
        {err && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{err}</p>}
      </Card>

      {trace && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <Stat label="Total Diproduksi" value={fmtNumber(trace.summary.totalProduced)} />
            <Stat label="Sisa di Gudang" value={fmtNumber(trace.summary.onHandQty)} />
            <Stat label="Sudah Terdistribusi" value={fmtNumber(trace.summary.distributedQty)} accent />
            <Stat label="Lokasi Terdampak" value={String(trace.summary.locationsCount)} />
          </div>

          <Section title={`Stok batch ${trace.batchNo}`}>
            {trace.stockItems.length === 0 ? <Empty /> : trace.stockItems.map((s: any) => (
              <Row key={s.id}><span>{s.product?.name}</span><span>{s.warehouse?.name}</span><span>{fmtNumber(s.qty)} unit</span><span>Exp {fmtDate(s.expiryDate)}</span><StatusBadge value={s.qcStatus} /></Row>
            ))}
          </Section>

          <Section title="Riwayat pergerakan stok">
            {trace.movements.length === 0 ? <Empty /> : trace.movements.map((m: any) => (
              <Row key={m.id}><StatusBadge value={m.type} /><span>{m.warehouse?.name}</span><span>{fmtNumber(m.qty)}</span><span className="text-slate-400">{fmtDate(m.createdAt)}</span></Row>
            ))}
          </Section>

          <Section title="Pelanggan terdampak (dari komplain batch)">
            {trace.affectedCustomers.length === 0 ? <Empty text="Tidak ada komplain terkait batch ini." /> : trace.affectedCustomers.map((c: any) => (
              <Row key={c.id}><span className="font-medium">{c.name}</span><span className="text-slate-500">{c.complaint}</span></Row>
            ))}
          </Section>
        </div>
      )}
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return <Card className="p-4"><div className="text-xs uppercase text-slate-400">{label}</div><div className={`mt-1 text-2xl font-black ${accent ? 'text-chili-600' : 'text-slate-800'}`}>{value}</div></Card>;
}
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <Card className="overflow-hidden"><div className="border-b border-slate-100 px-4 py-3 font-bold text-slate-700">{title}</div><div className="divide-y divide-slate-50">{children}</div></Card>;
}
function Row({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap items-center gap-4 px-4 py-2.5 text-sm text-slate-600">{children}</div>;
}
function Empty({ text = 'Tidak ada data.' }: { text?: string }) {
  return <div className="px-4 py-4 text-sm text-slate-400">{text}</div>;
}
