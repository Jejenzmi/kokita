import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api, apiError } from '../lib/api';
import { Card, Button, Modal, Spinner, fmtMoney, fmtNumber } from '../components/ui';
import { LineItems, type Line } from '../components/LineItems';
import { Header } from './ResourcePage';
import { ALL_ITEMS } from '../lib/catalog';
import { useAuth } from '../store/auth';

export default function BomBuilder() {
  const item = ALL_ITEMS.find((i) => i.path === '/boms')!;
  const qc = useQueryClient();
  const can = useAuth((s) => s.can);
  const [open, setOpen] = useState(false);

  const { data, isLoading } = useQuery({ queryKey: ['boms'], queryFn: async () => (await api.get('/boms')).data.data as any[] });

  return (
    <div className="animate-fadeup">
      <Header item={item} subtitle="Resep produksi multi-komponen — dasar perhitungan HPP & konsumsi bahan" />
      <div className="mb-4 flex">{can('production.bom.create') && <Button className="ml-auto" onClick={() => setOpen(true)}>+ Buat BOM</Button>}</div>
      {isLoading ? <Spinner /> : (
        <div className="grid gap-4 lg:grid-cols-2">
          {(data ?? []).map((b) => {
            const mat = b.lines.reduce((s: number, l: any) => s + Number(l.qty) * Number(l.product?.standardCost ?? 0), 0);
            const total = mat + Number(b.laborCost) + Number(b.overheadCost);
            return (
              <Card key={b.id} className="p-5">
                <div className="flex items-start justify-between">
                  <div><div className="font-bold text-slate-800">{b.product?.name}</div><div className="text-xs text-slate-400">{b.code} · v{b.version} · output {fmtNumber(b.outputQty)}</div></div>
                  <div className="text-right"><div className="text-xs text-slate-400">HPP/unit</div><div className="font-black text-chili-600">{fmtMoney(total / Number(b.outputQty || 1))}</div></div>
                </div>
                <div className="mt-3 space-y-1 border-t border-slate-100 pt-3 text-sm text-slate-600">
                  {b.lines.map((l: any) => <div key={l.id} className="flex justify-between"><span>{l.product?.name}</span><span>{fmtNumber(l.qty)}{Number(l.scrapRate) ? ` · scrap ${l.scrapRate}%` : ''}</span></div>)}
                </div>
                <div className="mt-2 flex justify-between text-xs text-slate-400"><span>TKL {fmtMoney(b.laborCost)} · OH {fmtMoney(b.overheadCost)}</span></div>
              </Card>
            );
          })}
        </div>
      )}
      {open && <CreateBom onClose={() => setOpen(false)} onSaved={() => { setOpen(false); qc.invalidateQueries({ queryKey: ['boms'] }); }} />}
    </div>
  );
}

function CreateBom({ onClose, onSaved }: { onClose: () => void; onSaved: () => void }) {
  const { data: fg } = useQuery({ queryKey: ['fgAll'], queryFn: async () => (await api.get('/products', { params: { type: 'FINISHED_GOOD' } })).data.data });
  const { data: mats } = useQuery({ queryKey: ['matsAll'], queryFn: async () => (await api.get('/products', { params: { take: 500 } })).data.data });
  const [form, setForm] = useState({ code: '', productId: '', version: '1.0', outputQty: 100, laborCost: 0, overheadCost: 0 });
  const [lines, setLines] = useState<Line[]>([{ productId: '', qty: 1, scrapRate: 0 }]);
  const [err, setErr] = useState('');
  const components = (mats ?? []).filter((p: any) => p.type !== 'FINISHED_GOOD');

  const save = useMutation({
    mutationFn: async () => (await api.post('/production/boms', { ...form, lines: lines.filter((l) => l.productId) })).data,
    onSuccess: onSaved, onError: (e) => setErr(apiError(e)),
  });
  const cls = 'w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-chili-400';

  return (
    <Modal open onClose={onClose} icon="🧾" title="Buat Bill of Materials" subtitle="Susun resep & komponen" wide>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Kode BOM *</span><input className={cls} value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="BOM-SAUS-1.0" /></label>
          <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Produk Output *</span>
            <select className={cls} value={form.productId} onChange={(e) => setForm({ ...form, productId: e.target.value })}>
              <option value="">— pilih —</option>{(fg ?? []).map((p: any) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select></label>
          <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Qty Output</span><input type="number" className={cls} value={form.outputQty} onChange={(e) => setForm({ ...form, outputQty: Number(e.target.value) })} /></label>
          <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Versi</span><input className={cls} value={form.version} onChange={(e) => setForm({ ...form, version: e.target.value })} /></label>
          <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Biaya TKL / batch</span><input type="number" className={cls} value={form.laborCost} onChange={(e) => setForm({ ...form, laborCost: Number(e.target.value) })} /></label>
          <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Overhead / batch</span><input type="number" className={cls} value={form.overheadCost} onChange={(e) => setForm({ ...form, overheadCost: Number(e.target.value) })} /></label>
        </div>
        <LineItems products={components} lines={lines} setLines={setLines} showPrice={false} showScrap />
        {err && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{err}</p>}
        <div className="flex justify-end gap-2"><Button variant="ghost" onClick={onClose}>Batal</Button><Button onClick={() => { setErr(''); save.mutate(); }} disabled={save.isPending}>Simpan BOM</Button></div>
      </div>
    </Modal>
  );
}
