import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api, apiError } from '../lib/api';
import { Card, Button, Spinner, StatusBadge, fmtNumber, fmtDate } from '../components/ui';
import { Header } from './ResourcePage';
import { ALL_ITEMS } from '../lib/catalog';
import { useAuth } from '../store/auth';

function nextMonth() { const d = new Date(); d.setMonth(d.getMonth() + 1); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; }

export default function Mps() {
  const item = ALL_ITEMS.find((i) => i.path === '/mps')!;
  const qc = useQueryClient();
  const can = useAuth((s) => s.can);
  const [period, setPeriod] = useState(nextMonth());
  const [msg, setMsg] = useState('');

  const { data, isLoading } = useQuery({ queryKey: ['mps', period], queryFn: async () => (await api.get('/ppc/mps', { params: { period } })).data.data as any[] });
  const refresh = () => qc.invalidateQueries({ queryKey: ['mps'] });

  const fromForecast = useMutation({ mutationFn: async () => (await api.post('/ppc/mps/from-forecast', { period })).data.data, onSuccess: (r) => { setMsg(`✅ MPS dibuat dari forecast (${r.count} produk).`); refresh(); }, onError: (e) => setMsg(apiError(e)) });
  const setStatus = useMutation({ mutationFn: async (v: { id: string; status: string; plannedQty?: number; scheduledAt?: string }) => (await api.put(`/ppc/mps/${v.id}`, v)).data, onSuccess: refresh, onError: (e) => setMsg(apiError(e)) });
  const release = useMutation({ mutationFn: async () => (await api.post('/ppc/mps/release', { period })).data.data, onSuccess: (r) => { setMsg(`✅ Rilis: ${r.filter((x: any) => x.wo).length} Work Order dibuat dari MPS. ${r.filter((x: any) => x.error).map((x: any) => x.product + ': ' + x.error).join('; ')}`); refresh(); qc.invalidateQueries({ queryKey: ['wos'] }); }, onError: (e) => setMsg(apiError(e)) });

  return (
    <div className="animate-fadeup">
      <Header item={item} subtitle="Jadwal induk produksi → digerakkan forecast → rilis jadi Work Order (menggerakkan MRP)" />
      <Card className="mb-5 p-4">
        <div className="flex flex-wrap items-end gap-3">
          <label><span className="mb-1 block text-sm font-medium text-slate-600">Periode</span><input value={period} onChange={(e) => setPeriod(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-sm" /></label>
          {can('production.plan.create') && <Button variant="ghost" onClick={() => { setMsg(''); fromForecast.mutate(); }} disabled={fromForecast.isPending}>↙ Buat dari Forecast</Button>}
          {can('production.wo.create') && <Button onClick={() => { setMsg(''); release.mutate(); }} disabled={release.isPending}>🚀 Rilis → Work Order</Button>}
        </div>
        {msg && <div className="mt-3 rounded-lg bg-chili-50 px-3 py-2 text-sm text-chili-700">{msg}</div>}
      </Card>

      <Card className="overflow-hidden">
        {isLoading ? <Spinner /> : (data?.length ?? 0) === 0 ? <div className="p-12 text-center text-slate-400">Belum ada MPS periode ini. Klik “Buat dari Forecast”.</div> : (
          <table className="w-full text-sm">
            <thead><tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-400">
              <th className="px-4 py-3">Produk</th><th className="px-4 py-3">Sumber</th><th className="px-4 py-3 text-right">Rencana Qty</th><th className="px-4 py-3">Jadwal</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Aksi</th>
            </tr></thead>
            <tbody>
              {data!.map((m) => (
                <tr key={m.id} className="border-b border-slate-100">
                  <td className="px-4 py-3 font-medium text-slate-700">{m.product?.name}</td>
                  <td className="px-4 py-3"><span className="rounded bg-slate-100 px-2 py-0.5 text-xs">{m.source}</span></td>
                  <td className="px-4 py-3 text-right">
                    {m.status === 'RELEASED' ? fmtNumber(m.plannedQty) :
                      <input type="number" defaultValue={Number(m.plannedQty)} className="w-24 rounded border border-slate-200 px-2 py-1 text-right" onBlur={(e) => Number(e.target.value) !== Number(m.plannedQty) && setStatus.mutate({ id: m.id, status: m.status, plannedQty: Number(e.target.value) })} />}
                  </td>
                  <td className="px-4 py-3">
                    {m.status === 'RELEASED' ? fmtDate(m.scheduledAt) :
                      <input type="date" defaultValue={m.scheduledAt ? String(m.scheduledAt).slice(0, 10) : ''} className="rounded border border-slate-200 px-2 py-1 text-xs" onChange={(e) => setStatus.mutate({ id: m.id, status: m.status, scheduledAt: e.target.value })} />}
                  </td>
                  <td className="px-4 py-3"><StatusBadge value={m.status} /></td>
                  <td className="px-4 py-3">
                    {m.status === 'DRAFT' && can('production.plan.update') && <Button variant="soft" onClick={() => setStatus.mutate({ id: m.id, status: 'FIRM' })}>Firm-kan</Button>}
                    {m.status === 'FIRM' && can('production.plan.update') && <Button variant="ghost" onClick={() => setStatus.mutate({ id: m.id, status: 'DRAFT' })}>Batal Firm</Button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
      <p className="mt-3 text-xs text-slate-400">Alur: Forecast → MPS (DRAFT) → <b>Firm-kan</b> + isi jadwal → <b>Rilis</b> ⇒ Work Order + operasi (routing) otomatis dibuat, lalu jalankan MRP.</p>
    </div>
  );
}
