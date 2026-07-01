import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api, apiError } from '../lib/api';
import { Card, Button, Modal, Spinner, StatusBadge, fmtNumber, fmtDate } from '../components/ui';
import { Header } from './ResourcePage';
import { ALL_ITEMS } from '../lib/catalog';
import { useAuth } from '../store/auth';

export default function Opname() {
  const item = ALL_ITEMS.find((i) => i.path === '/stock-opnames')!;
  const qc = useQueryClient();
  const can = useAuth((s) => s.can);
  const [create, setCreate] = useState(false);
  const [recon, setRecon] = useState<any | null>(null);
  const [msg, setMsg] = useState('');

  const { data, isLoading } = useQuery({ queryKey: ['opnames'], queryFn: async () => (await api.get('/stock-opnames')).data.data as any[] });
  const refresh = () => qc.invalidateQueries({ queryKey: ['opnames'] });

  const createM = useMutation({
    mutationFn: async (warehouseId: string) => (await api.post('/stock-opnames', { warehouseId, note: 'Opname' })).data,
    onSuccess: () => { setCreate(false); refresh(); }, onError: (e) => setMsg(apiError(e)),
  });

  return (
    <div className="animate-fadeup">
      <Header item={item} subtitle="Hitung fisik → rekonsiliasi otomatis (adjust stok + jurnal selisih)" />
      <Card className="overflow-hidden">
        <div className="flex items-center gap-3 border-b border-slate-100 p-4">
          <span className="text-sm text-slate-400">{data?.length ?? 0} opname</span>
          {can('inventory.opname.create') && <Button className="ml-auto" onClick={() => setCreate(true)}>+ Opname Baru</Button>}
        </div>
        {msg && <div className="border-b border-slate-100 bg-chili-50 px-4 py-2 text-sm text-chili-700">{msg}</div>}
        {isLoading ? <Spinner /> : (data?.length ?? 0) === 0 ? <div className="p-12 text-center text-slate-400">Belum ada opname.</div> : (
          <table className="w-full text-sm">
            <thead><tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-400">
              <th className="px-4 py-3">Nomor</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Tanggal</th><th className="px-4 py-3">Aksi</th>
            </tr></thead>
            <tbody>
              {data!.map((o) => (
                <tr key={o.id} className="border-b border-slate-100">
                  <td className="px-4 py-3 font-medium text-slate-700">{o.number}</td>
                  <td className="px-4 py-3"><StatusBadge value={o.status} /></td>
                  <td className="px-4 py-3">{fmtDate(o.createdAt)}</td>
                  <td className="px-4 py-3">{o.status !== 'RECONCILED' && can('inventory.opname.update') && <Button variant="soft" onClick={() => setRecon(o)}>Hitung & Rekonsiliasi</Button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
      {create && <PickWarehouse onPick={(id) => createM.mutate(id)} onClose={() => setCreate(false)} />}
      {recon && <ReconcileModal opname={recon} onClose={() => setRecon(null)} onDone={(m) => { setRecon(null); setMsg(m); refresh(); }} />}
    </div>
  );
}

function PickWarehouse({ onPick, onClose }: { onPick: (id: string) => void; onClose: () => void }) {
  const { data: whs } = useQuery({ queryKey: ['whO'], queryFn: async () => (await api.get('/warehouses')).data.data });
  const [id, setId] = useState('');
  const cls = 'w-full rounded-xl border border-slate-200 px-3 py-2 text-sm';
  return (
    <Modal open onClose={onClose} icon="📋" title="Opname Baru">
      <div className="space-y-4">
        <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Gudang</span>
          <select className={cls} value={id} onChange={(e) => setId(e.target.value)}><option value="">— pilih —</option>{(whs ?? []).map((w: any) => <option key={w.id} value={w.id}>{w.name}</option>)}</select></label>
        <div className="flex justify-end gap-2"><Button variant="ghost" onClick={onClose}>Batal</Button><Button onClick={() => id && onPick(id)}>Buat</Button></div>
      </div>
    </Modal>
  );
}

function ReconcileModal({ opname, onClose, onDone }: { opname: any; onClose: () => void; onDone: (m: string) => void }) {
  const { data: products } = useQuery({ queryKey: ['prodOpname'], queryFn: async () => (await api.get('/products', { params: { take: 500 } })).data.data });
  const { data: onHand } = useQuery({ queryKey: ['onhand'], queryFn: async () => (await api.get('/inventory/on-hand')).data.data as any[] });
  const [counts, setCounts] = useState<Record<string, string>>({});
  const [err, setErr] = useState('');

  const systemMap: Record<string, number> = {};
  (onHand ?? []).filter((r) => r.qcStatus === 'PASSED').forEach((r) => { systemMap[r.productId] = r.qty; });

  const save = useMutation({
    mutationFn: async () => {
      const lines = Object.entries(counts).filter(([, v]) => v !== '').map(([productId, v]) => ({ productId, countedQty: Number(v) }));
      if (!lines.length) throw new Error('Isi minimal satu hitungan fisik.');
      return (await api.post(`/inventory/opnames/${opname.id}/reconcile`, { lines })).data.data;
    },
    onSuccess: (r) => onDone(`✅ Rekonsiliasi ${opname.number} selesai — ${r.results.filter((x: any) => x.diff !== 0).length} item disesuaikan + jurnal selisih.`),
    onError: (e) => setErr(apiError(e)),
  });

  const stocked = (products ?? []).filter((p: any) => p.type !== 'FINISHED_GOOD' || systemMap[p.id]);

  return (
    <Modal open onClose={onClose} icon="📋" title={`Rekonsiliasi ${opname.number}`} subtitle="Isi hasil hitung fisik; kosong = tak dihitung" wide>
      <div className="space-y-4">
        <div className="max-h-[50vh] overflow-y-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-white"><tr className="border-b text-left text-xs uppercase text-slate-400"><th className="py-2">Produk</th><th className="py-2 text-right">Sistem</th><th className="py-2 text-right">Hitung Fisik</th></tr></thead>
            <tbody>
              {stocked.map((p: any) => (
                <tr key={p.id} className="border-b border-slate-50">
                  <td className="py-2">{p.name} <span className="text-xs text-slate-400">{p.uom?.code}</span></td>
                  <td className="py-2 text-right text-slate-500">{fmtNumber(systemMap[p.id] ?? 0)}</td>
                  <td className="py-2 text-right"><input type="number" step="any" className="w-28 rounded-lg border border-slate-200 px-2 py-1 text-right text-sm" value={counts[p.id] ?? ''} onChange={(e) => setCounts({ ...counts, [p.id]: e.target.value })} placeholder="—" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {err && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{err}</p>}
        <div className="flex justify-end gap-2"><Button variant="ghost" onClick={onClose}>Batal</Button><Button onClick={() => { setErr(''); save.mutate(); }} disabled={save.isPending}>Rekonsiliasi</Button></div>
      </div>
    </Modal>
  );
}
