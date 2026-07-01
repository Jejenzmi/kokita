import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api, apiError } from '../lib/api';
import { Card, Button, Modal, Spinner, StatusBadge, fmtMoney, fmtNumber } from '../components/ui';
import { Header } from './ResourcePage';
import { ALL_ITEMS } from '../lib/catalog';
import { useAuth } from '../store/auth';

export default function Production() {
  const item = ALL_ITEMS.find((i) => i.path === '/work-orders')!;
  const qc = useQueryClient();
  const can = useAuth((s) => s.can);
  const [create, setCreate] = useState(false);
  const [complete, setComplete] = useState<any | null>(null);
  const [ops, setOps] = useState<any | null>(null);
  const [msg, setMsg] = useState('');

  const { data, isLoading } = useQuery({ queryKey: ['wos'], queryFn: async () => (await api.get('/work-orders')).data.data as any[] });
  const refresh = () => qc.invalidateQueries({ queryKey: ['wos'] });

  const release = useMutation({
    mutationFn: async (id: string) => (await api.post(`/production/work-orders/${id}/release`, {})).data,
    onSuccess: () => { setMsg('✅ Work Order dirilis ke lantai produksi.'); refresh(); }, onError: (e) => setMsg(apiError(e)),
  });

  return (
    <div className="animate-fadeup">
      <Header item={item} subtitle="Eksekusi BOM → konsumsi bahan (FEFO) → HPP dihitung real-time → jurnal otomatis" />
      <Card className="overflow-hidden">
        <div className="flex items-center gap-3 border-b border-slate-100 p-4">
          <span className="text-sm text-slate-400">{data?.length ?? 0} work order</span>
          {can('production.wo.create') && <Button className="ml-auto" onClick={() => setCreate(true)}>+ Work Order</Button>}
        </div>
        {msg && <div className="border-b border-slate-100 bg-chili-50 px-4 py-2 text-sm text-chili-700">{msg}</div>}
        {isLoading ? <Spinner /> : (data?.length ?? 0) === 0 ? <div className="p-12 text-center text-slate-400">Belum ada Work Order.</div> : (
          <table className="w-full text-sm">
            <thead><tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-400">
              <th className="px-4 py-3">Nomor</th><th className="px-4 py-3">Produk</th><th className="px-4 py-3">Rencana</th>
              <th className="px-4 py-3">Diproduksi</th><th className="px-4 py-3">HPP/unit</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Aksi</th>
            </tr></thead>
            <tbody>
              {data!.map((wo) => (
                <tr key={wo.id} className="border-b border-slate-100">
                  <td className="px-4 py-3 font-medium text-slate-700">{wo.number}</td>
                  <td className="px-4 py-3">{wo.product?.name}</td>
                  <td className="px-4 py-3">{fmtNumber(wo.plannedQty)}</td>
                  <td className="px-4 py-3">{fmtNumber(wo.producedQty)}</td>
                  <td className="px-4 py-3 font-semibold text-chili-600">{Number(wo.unitCost) > 0 ? fmtMoney(wo.unitCost) : '—'}</td>
                  <td className="px-4 py-3"><StatusBadge value={wo.status} /></td>
                  <td className="px-4 py-3"><div className="flex gap-1.5">
                    {wo.status !== 'DONE' && <Button variant="ghost" onClick={() => setOps(wo)}>Operasi/WIP</Button>}
                    {wo.status === 'PLANNED' && can('production.wo.update') && <Button variant="soft" onClick={() => release.mutate(wo.id)}>Rilis</Button>}
                    {['RELEASED', 'IN_PROGRESS', 'PLANNED'].includes(wo.status) && can('production.wo.complete') && <Button variant="soft" onClick={() => setComplete(wo)}>Selesaikan</Button>}
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
      {create && <CreateWO onClose={() => setCreate(false)} onSaved={() => { setCreate(false); refresh(); }} />}
      {complete && <CompleteWO wo={complete} onClose={() => setComplete(null)} onDone={(r) => { setComplete(null); setMsg(`✅ ${complete.number} selesai · HPP/unit ${fmtMoney(r.unitCost)} (bahan ${fmtMoney(r.materialCost)} + TKL ${fmtMoney(r.laborCost)} + OH ${fmtMoney(r.overheadCost)})`); refresh(); }} />}
      {ops && <OpsModal wo={ops} onClose={() => setOps(null)} onMsg={(m) => { setMsg(m); refresh(); }} />}
    </div>
  );
}

function OpsModal({ wo, onClose, onMsg }: { wo: any; onClose: () => void; onMsg: (m: string) => void }) {
  const qc = useQueryClient();
  const can = useAuth((s) => s.can);
  const { data, isLoading } = useQuery({ queryKey: ['ops', wo.id], queryFn: async () => (await api.get(`/production/work-orders/${wo.id}/operations`)).data.data as any[] });
  const refresh = () => qc.invalidateQueries({ queryKey: ['ops', wo.id] });

  const issue = useMutation({
    mutationFn: async () => (await api.post(`/production/work-orders/${wo.id}/issue-materials`, {})).data.data,
    onSuccess: (r) => onMsg(`✅ Bahan dikeluarkan (${r.number}) · biaya ${fmtMoney(r.totalCost)}. Saat WO selesai, HPP pakai biaya ini (tanpa backflush ulang).`),
    onError: (e) => onMsg(apiError(e)),
  });
  const progress = useMutation({
    mutationFn: async (v: { opId: string; status: string }) => (await api.post(`/production/work-orders/${wo.id}/operations/${v.opId}/progress`, { status: v.status })).data,
    onSuccess: refresh,
  });

  const done = (data ?? []).filter((o) => o.status === 'DONE').length;
  return (
    <Modal open onClose={onClose} icon="⚙️" title={`Operasi Produksi — ${wo.number}`} subtitle={wo.product?.name} wide>
      <div className="mb-4 flex items-center gap-3">
        <div className="text-sm text-slate-500">{done}/{data?.length ?? 0} operasi selesai</div>
        {can('production.wo.update') && (
          wo.materialsIssued
            ? <span className="ml-auto rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">Bahan sudah dikeluarkan ✓</span>
            : <Button className="ml-auto" onClick={() => issue.mutate()} disabled={issue.isPending}>📦 Keluarkan Bahan (FEFO)</Button>
        )}
      </div>
      {isLoading ? <Spinner /> : (data?.length ?? 0) === 0 ? (
        <div className="rounded-xl bg-amber-50 p-4 text-sm text-amber-700">Work Order ini belum punya routing/operasi. Tambahkan routing di BOM, atau buat WO lewat rilis MPS.</div>
      ) : (
        <div className="space-y-2">
          {data!.map((op) => (
            <div key={op.id} className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-2.5">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-purple-100 text-xs font-bold text-purple-700">{op.seq}</span>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium text-slate-700">{op.name}</div>
                <div className="text-xs text-slate-400">{op.workCenter?.name ?? '—'} · {op.plannedMins} menit</div>
              </div>
              <StatusBadge value={op.status} />
              {can('production.wo.update') && op.status !== 'DONE' && (
                <div className="flex gap-1">
                  {op.status === 'PENDING' && <Button variant="ghost" onClick={() => progress.mutate({ opId: op.id, status: 'IN_PROGRESS' })}>Mulai</Button>}
                  <Button variant="soft" onClick={() => progress.mutate({ opId: op.id, status: 'DONE' })}>Selesai</Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
}

function CreateWO({ onClose, onSaved }: { onClose: () => void; onSaved: () => void }) {
  const { data: boms } = useQuery({ queryKey: ['boms'], queryFn: async () => (await api.get('/boms')).data.data });
  const [bomId, setBomId] = useState('');
  const [plannedQty, setQty] = useState(100);
  const [err, setErr] = useState('');
  const { data: hpp } = useQuery({ queryKey: ['hpp', bomId], queryFn: async () => (await api.get(`/production/bom/${bomId}/hpp`)).data.data, enabled: !!bomId });
  const save = useMutation({
    mutationFn: async () => (await api.post('/production/work-orders', { bomId, plannedQty })).data,
    onSuccess: onSaved, onError: (e) => setErr(apiError(e)),
  });
  const cls = 'w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-chili-400';
  return (
    <Modal open onClose={onClose} title="Buat Work Order">
      <div className="space-y-4">
        <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">BOM / Resep *</span>
          <select className={cls} value={bomId} onChange={(e) => setBomId(e.target.value)}>
            <option value="">— pilih —</option>{(boms ?? []).map((b: any) => <option key={b.id} value={b.id}>{b.code} → {b.product?.name}</option>)}
          </select>
        </label>
        <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Jumlah Produksi</span>
          <input type="number" className={cls} value={plannedQty} onChange={(e) => setQty(Number(e.target.value))} /></label>
        {hpp && <div className="rounded-xl bg-chili-50 p-3 text-sm text-chili-800">
          Estimasi HPP/unit: <b>{fmtMoney(hpp.unitHpp)}</b><div className="text-xs text-chili-600">Bahan {fmtMoney(hpp.materialCost)} + TKL {fmtMoney(hpp.laborCost)} + OH {fmtMoney(hpp.overheadCost)}</div>
        </div>}
        {err && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{err}</p>}
        <div className="flex justify-end gap-2"><Button variant="ghost" onClick={onClose}>Batal</Button><Button onClick={() => { setErr(''); save.mutate(); }} disabled={save.isPending}>Buat</Button></div>
      </div>
    </Modal>
  );
}

function CompleteWO({ wo, onClose, onDone }: { wo: any; onClose: () => void; onDone: (r: any) => void }) {
  const [producedQty, setQty] = useState(Number(wo.plannedQty));
  const [scrapQty, setScrap] = useState(0);
  const [err, setErr] = useState('');
  const save = useMutation({
    mutationFn: async () => (await api.post(`/production/work-orders/${wo.id}/complete`, { producedQty, scrapQty })).data.data,
    onSuccess: onDone, onError: (e) => setErr(apiError(e)),
  });
  const cls = 'w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-chili-400';
  return (
    <Modal open onClose={onClose} title={`Selesaikan ${wo.number}`}>
      <div className="space-y-4">
        <p className="text-sm text-slate-500">Bahan akan dikonsumsi FEFO, HPP dihitung dari biaya batch aktual, barang jadi masuk karantina QC.</p>
        <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Qty Diproduksi</span><input type="number" className={cls} value={producedQty} onChange={(e) => setQty(Number(e.target.value))} /></label>
        <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Qty Scrap / Susut</span><input type="number" className={cls} value={scrapQty} onChange={(e) => setScrap(Number(e.target.value))} /></label>
        {err && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{err}</p>}
        <div className="flex justify-end gap-2"><Button variant="ghost" onClick={onClose}>Batal</Button><Button onClick={() => { setErr(''); save.mutate(); }} disabled={save.isPending}>Hitung HPP &amp; Selesai</Button></div>
      </div>
    </Modal>
  );
}
