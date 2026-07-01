import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { api, apiError } from '../lib/api';
import { Card, Button, Spinner, fmtMoney, fmtNumber } from '../components/ui';
import { Header } from './ResourcePage';
import { ALL_ITEMS } from '../lib/catalog';
import { useAuth } from '../store/auth';

export default function MrpPlanner() {
  const item = ALL_ITEMS.find((i) => i.path === '/mrp')!;
  const can = useAuth((s) => s.can);
  const [picked, setPicked] = useState<Record<string, boolean>>({});
  const [msg, setMsg] = useState('');

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['mrp'],
    queryFn: async () => (await api.get('/procurement/mrp/run')).data.data as any[],
  });

  const toPr = useMutation({
    mutationFn: async () => {
      const lines = (data ?? []).filter((s) => picked[s.productId]).map((s) => ({ productId: s.productId, qty: s.suggestedQty }));
      if (!lines.length) throw new Error('Pilih minimal satu item.');
      return (await api.post('/procurement/mrp/to-pr', { lines })).data.data;
    },
    onSuccess: (pr) => { setMsg(`✅ Purchase Requisition ${pr.number} dibuat dari MRP.`); setPicked({}); },
    onError: (e) => setMsg(apiError(e)),
  });

  const rows = data ?? [];
  const totalValue = rows.filter((s) => picked[s.productId]).reduce((t, s) => t + s.estimatedValue, 0);

  return (
    <div className="animate-fadeup">
      <Header item={item} subtitle="Kalkulasi kebutuhan bahan baku dari Work Order & reorder point" />
      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 p-4">
          <Button variant="ghost" onClick={() => refetch()}>🔄 Hitung ulang</Button>
          <div className="ml-auto flex items-center gap-3">
            {totalValue > 0 && <span className="text-sm text-slate-500">Estimasi: <b>{fmtMoney(totalValue)}</b></span>}
            {can('procurement.pr.create') && <Button onClick={() => { setMsg(''); toPr.mutate(); }} disabled={toPr.isPending}>→ Buat Purchase Requisition</Button>}
          </div>
        </div>
        {msg && <div className="border-b border-slate-100 bg-chili-50 px-4 py-2 text-sm text-chili-700">{msg}</div>}
        {isLoading ? <Spinner /> : rows.length === 0 ? <div className="p-12 text-center text-slate-400">Semua bahan baku mencukupi 🎉</div> : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-400">
                <th className="px-4 py-3"><input type="checkbox" className="accent-chili-600" onChange={(e) => { const all: any = {}; rows.forEach((s) => all[s.productId] = e.target.checked); setPicked(all); }} /></th>
                <th className="px-4 py-3">Bahan</th><th className="px-4 py-3">On-Hand</th><th className="px-4 py-3">Kebutuhan</th>
                <th className="px-4 py-3">Min Stok</th><th className="px-4 py-3">Saran Beli</th><th className="px-4 py-3">Estimasi Nilai</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((s) => (
                <tr key={s.productId} className="border-b border-slate-100 hover:bg-chili-50/40">
                  <td className="px-4 py-3"><input type="checkbox" className="accent-chili-600" checked={!!picked[s.productId]} onChange={(e) => setPicked((p) => ({ ...p, [s.productId]: e.target.checked }))} /></td>
                  <td className="px-4 py-3"><div className="font-medium text-slate-700">{s.name}</div><div className="text-xs text-slate-400">{s.sku} · {s.uom}</div></td>
                  <td className="px-4 py-3">{fmtNumber(s.onHand)}</td>
                  <td className="px-4 py-3">{fmtNumber(s.grossRequirement)}</td>
                  <td className="px-4 py-3">{fmtNumber(s.minStock)}</td>
                  <td className="px-4 py-3 font-semibold text-chili-600">{fmtNumber(s.suggestedQty)}</td>
                  <td className="px-4 py-3">{fmtMoney(s.estimatedValue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}
