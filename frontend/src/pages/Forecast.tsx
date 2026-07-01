import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api, apiError } from '../lib/api';
import { Card, Button, Spinner, fmtNumber } from '../components/ui';
import { Header } from './ResourcePage';
import { ALL_ITEMS } from '../lib/catalog';
import { useAuth } from '../store/auth';

function nextMonth() { const d = new Date(); d.setMonth(d.getMonth() + 1); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; }

export default function Forecast() {
  const item = ALL_ITEMS.find((i) => i.path === '/forecast')!;
  const qc = useQueryClient();
  const can = useAuth((s) => s.can);
  const [period, setPeriod] = useState(nextMonth());
  const [msg, setMsg] = useState('');

  const preview = useQuery({ queryKey: ['fcpreview'], queryFn: async () => (await api.get('/ppc/forecast/preview')).data.data as any[] });
  const saved = useQuery({ queryKey: ['forecasts', period], queryFn: async () => (await api.get('/ppc/forecast', { params: { period } })).data.data as any[] });

  const gen = useMutation({
    mutationFn: async () => (await api.post('/ppc/forecast/generate', { period })).data.data,
    onSuccess: (r) => { setMsg(`✅ Forecast periode ${r.period} disimpan (${r.count} produk).`); qc.invalidateQueries({ queryKey: ['forecasts'] }); },
    onError: (e) => setMsg(apiError(e)),
  });

  return (
    <div className="animate-fadeup">
      <Header item={item} subtitle="Peramalan permintaan (moving average dari histori penjualan terkirim) → input MPS/MRP" />
      <Card className="mb-5 p-5">
        <div className="flex flex-wrap items-end gap-3">
          <label><span className="mb-1 block text-sm font-medium text-slate-600">Periode (YYYY-MM)</span>
            <input value={period} onChange={(e) => setPeriod(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-sm" /></label>
          {can('production.plan.create') && <Button onClick={() => { setMsg(''); gen.mutate(); }} disabled={gen.isPending}>Simpan Forecast Periode Ini</Button>}
          {msg && <span className="text-sm text-chili-600">{msg}</span>}
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="overflow-hidden">
          <div className="border-b border-slate-100 p-4 font-bold text-slate-700">Perhitungan Moving Average (3 bulan)</div>
          {preview.isLoading ? <Spinner /> : (
            <table className="w-full text-sm">
              <thead><tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-400"><th className="px-4 py-3">Produk</th><th className="px-4 py-3 text-right">Histori Terjual</th><th className="px-4 py-3 text-right">Forecast/bulan</th></tr></thead>
              <tbody>{(preview.data ?? []).map((r) => (
                <tr key={r.productId} className="border-b border-slate-100"><td className="px-4 py-2.5">{r.name}<div className="text-xs text-slate-400">{r.sku}</div></td><td className="px-4 py-2.5 text-right">{fmtNumber(r.historyQty)}</td><td className="px-4 py-2.5 text-right font-semibold text-purple-700">{fmtNumber(r.forecastQty)}</td></tr>
              ))}</tbody>
            </table>
          )}
        </Card>
        <Card className="overflow-hidden">
          <div className="border-b border-slate-100 p-4 font-bold text-slate-700">Forecast Tersimpan — {period}</div>
          {saved.isLoading ? <Spinner /> : (saved.data?.length ?? 0) === 0 ? <div className="p-8 text-center text-slate-400">Belum ada forecast periode ini.</div> : (
            <table className="w-full text-sm">
              <thead><tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-400"><th className="px-4 py-3">Produk</th><th className="px-4 py-3">Metode</th><th className="px-4 py-3 text-right">Qty</th></tr></thead>
              <tbody>{(saved.data ?? []).map((r) => (
                <tr key={r.id} className="border-b border-slate-100"><td className="px-4 py-2.5">{r.product?.name}</td><td className="px-4 py-2.5"><span className="rounded bg-slate-100 px-2 py-0.5 text-xs">{r.method}</span></td><td className="px-4 py-2.5 text-right font-semibold">{fmtNumber(r.qty)}</td></tr>
              ))}</tbody>
            </table>
          )}
        </Card>
      </div>
    </div>
  );
}
