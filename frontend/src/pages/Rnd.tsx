import { useState } from 'react';
import { createPortal } from 'react-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api, apiError } from '../lib/api';
import { Card, Button, Spinner, StatusBadge, fmtMoney, fmtNumber } from '../components/ui';
import { Header } from './ResourcePage';
import { ALL_ITEMS } from '../lib/catalog';
import { useAuth } from '../store/auth';

export default function Rnd() {
  const item = ALL_ITEMS.find((i) => i.path === '/rnd')!;
  const qc = useQueryClient();
  const can = useAuth((s) => s.can);
  const [open, setOpen] = useState<any | null>(null);
  const [msg, setMsg] = useState('');

  const { data, isLoading } = useQuery({ queryKey: ['formulations'], queryFn: async () => (await api.get('/formulations')).data.data as any[] });

  return (
    <div className="animate-fadeup">
      <Header item={item} subtitle="Sandbox formulasi resep & simulasi HPP sebelum produksi massal" />
      {msg && <div className="mb-4 rounded-xl bg-chili-50 px-4 py-2 text-sm text-chili-700">{msg}</div>}
      {isLoading ? <Spinner /> : (
        <div className="grid gap-4 lg:grid-cols-2">
          {(data ?? []).map((f) => (
            <Card key={f.id} className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-bold text-slate-800">{f.name}</div>
                  <div className="text-xs text-slate-400">{f.code} · v{f.version}</div>
                </div>
                <StatusBadge value={f.status} />
              </div>
              <div className="mt-3 space-y-1 text-sm text-slate-600">
                {f.lines.map((l: any) => <div key={l.id} className="flex justify-between"><span>{l.product?.name}</span><span>{fmtNumber(l.qty)}</span></div>)}
              </div>
              <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3">
                <Button variant="ghost" onClick={() => setOpen(f)}>💰 Simulasi HPP</Button>
                {can('rnd.formula.approve') && f.status !== 'RELEASED' && <PromoteBtn formulation={f} onDone={(m) => { setMsg(m); qc.invalidateQueries({ queryKey: ['formulations'] }); }} />}
              </div>
            </Card>
          ))}
        </div>
      )}
      {open && <HppModal formulation={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

function HppModal({ formulation, onClose }: { formulation: any; onClose: () => void }) {
  const { data, isLoading } = useQuery({ queryKey: ['fhpp', formulation.id], queryFn: async () => (await api.get(`/advanced/rnd/formulations/${formulation.id}/hpp`)).data.data });
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4" onClick={onClose}>
      <Card className="max-h-[90vh] w-full max-w-md overflow-y-auto p-6 animate-fadeup" onClick={(e) => e.stopPropagation()}>
        <h3 className="mb-1 text-lg font-bold text-slate-800">Simulasi HPP — {formulation.name}</h3>
        <p className="mb-4 text-xs text-slate-400">Dihitung dari harga bahan baku terkini (real-time dari Procurement).</p>
        {isLoading ? <Spinner /> : (
          <div className="space-y-2">
            <Row label="Total biaya bahan" value={fmtMoney(data.materialCost)} />
            <Row label="Target yield" value={fmtNumber(formulation.targetYield) + ' unit'} />
            <div className="rounded-xl bg-chili-50 p-4 text-center">
              <div className="text-xs uppercase text-chili-500">Estimasi HPP / unit</div>
              <div className="text-3xl font-black text-chili-700">{fmtMoney(data.unitHpp)}</div>
            </div>
          </div>
        )}
        <div className="mt-4 text-right"><Button variant="ghost" onClick={onClose}>Tutup</Button></div>
      </Card>
    </div>,
    document.body,
  );
}

function PromoteBtn({ formulation, onDone }: { formulation: any; onDone: (m: string) => void }) {
  const { data: products } = useQuery({ queryKey: ['prodFgPromote'], queryFn: async () => (await api.get('/products', { params: { type: 'FINISHED_GOOD' } })).data.data });
  const [pick, setPick] = useState(false);
  const [productId, setProductId] = useState('');
  const promote = useMutation({
    mutationFn: async () => (await api.post(`/advanced/rnd/formulations/${formulation.id}/promote`, { productId })).data.data,
    onSuccess: (bom) => { setPick(false); onDone(`✅ Formula dipromosikan ke BOM produksi ${bom.code}.`); },
    onError: (e) => onDone(apiError(e)),
  });
  if (!pick) return <Button variant="soft" onClick={() => setPick(true)}>→ Promosikan ke BOM</Button>;
  return (
    <div className="flex items-center gap-2">
      <select className="rounded-lg border border-slate-200 px-2 py-1.5 text-sm" value={productId} onChange={(e) => setProductId(e.target.value)}>
        <option value="">— barang jadi —</option>{(products ?? []).map((p: any) => <option key={p.id} value={p.id}>{p.name}</option>)}
      </select>
      <Button variant="soft" onClick={() => productId && promote.mutate()} disabled={promote.isPending}>OK</Button>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between rounded-lg bg-slate-50 px-3 py-2 text-sm"><span className="text-slate-500">{label}</span><span className="font-semibold text-slate-700">{value}</span></div>;
}
