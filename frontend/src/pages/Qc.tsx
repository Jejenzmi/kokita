import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api, apiError } from '../lib/api';
import { Card, Button, Modal, Spinner, fmtNumber, fmtDate } from '../components/ui';
import { Header } from './ResourcePage';
import { ALL_ITEMS } from '../lib/catalog';
import { useAuth } from '../store/auth';

export default function Qc() {
  const item = ALL_ITEMS.find((i) => i.path === '/qc')!;
  const qc = useQueryClient();
  const can = useAuth((s) => s.can);
  const [test, setTest] = useState<any | null>(null);
  const [msg, setMsg] = useState('');

  const { data, isLoading } = useQuery({ queryKey: ['quarantine'], queryFn: async () => (await api.get('/qc/quarantine')).data.data as any[] });
  const refresh = () => qc.invalidateQueries({ queryKey: ['quarantine'] });

  const release = useMutation({
    mutationFn: async ({ id, verdict }: { id: string; verdict: string }) => (await api.post(`/qc/release/${id}`, { verdict })).data,
    onSuccess: (_d, v) => { setMsg(v.verdict === 'REJECTED' ? '⛔ Batch ditolak.' : '✅ Batch lolos & dirilis untuk produksi/penjualan.'); refresh(); },
    onError: (e) => setMsg(apiError(e)),
  });

  return (
    <div className="animate-fadeup">
      <Header item={item} subtitle="Karantina batch sampai lolos uji lab (pH, viskositas) — krusial untuk Halal & BPOM" />
      <Card className="overflow-hidden">
        <div className="border-b border-slate-100 p-4 text-sm text-slate-400">{data?.length ?? 0} batch dalam karantina</div>
        {msg && <div className="border-b border-slate-100 bg-chili-50 px-4 py-2 text-sm text-chili-700">{msg}</div>}
        {isLoading ? <Spinner /> : (data?.length ?? 0) === 0 ? <div className="p-12 text-center text-slate-400">Tidak ada batch menunggu QC 🎉</div> : (
          <table className="w-full text-sm">
            <thead><tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-400">
              <th className="px-4 py-3">Produk</th><th className="px-4 py-3">Batch</th><th className="px-4 py-3">Gudang</th>
              <th className="px-4 py-3">Qty</th><th className="px-4 py-3">Kadaluarsa</th><th className="px-4 py-3">Aksi</th>
            </tr></thead>
            <tbody>
              {data!.map((s) => (
                <tr key={s.id} className="border-b border-slate-100">
                  <td className="px-4 py-3 font-medium text-slate-700">{s.product?.name}</td>
                  <td className="px-4 py-3">{s.batchNo}</td>
                  <td className="px-4 py-3">{s.warehouse?.name}</td>
                  <td className="px-4 py-3">{fmtNumber(s.qty)}</td>
                  <td className="px-4 py-3">{fmtDate(s.expiryDate)}</td>
                  <td className="px-4 py-3"><div className="flex gap-2">
                    {can('qc.test.create') && <Button variant="ghost" onClick={() => setTest(s)}>Catat Uji</Button>}
                    {can('qc.release') && <>
                      <Button variant="soft" onClick={() => release.mutate({ id: s.id, verdict: 'PASSED' })}>Lolos</Button>
                      <Button variant="danger" onClick={() => release.mutate({ id: s.id, verdict: 'REJECTED' })}>Tolak</Button>
                    </>}
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
      {test && <TestModal item={test} onClose={() => setTest(null)} onSaved={() => { setTest(null); refresh(); }} />}
    </div>
  );
}

function TestModal({ item, onClose, onSaved }: { item: any; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({ testType: 'PH', ph: 4.2, viscosity: 1200, verdict: 'PASSED', result: '' });
  const [err, setErr] = useState('');
  const save = useMutation({
    mutationFn: async () => (await api.post('/qc/tests', { stockItemId: item.id, ...form })).data,
    onSuccess: onSaved, onError: (e) => setErr(apiError(e)),
  });
  const cls = 'w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-chili-400';
  return (
    <Modal open onClose={onClose} title={`Uji Lab — ${item.product?.name}`}>
      <div className="space-y-4">
        <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Jenis Uji</span>
          <select className={cls} value={form.testType} onChange={(e) => setForm({ ...form, testType: e.target.value })}>{['PH', 'VISCOSITY', 'MICROBIO', 'SENSORY'].map((t) => <option key={t}>{t}</option>)}</select></label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">pH</span><input type="number" step="any" className={cls} value={form.ph} onChange={(e) => setForm({ ...form, ph: Number(e.target.value) })} /></label>
          <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Viskositas (cP)</span><input type="number" className={cls} value={form.viscosity} onChange={(e) => setForm({ ...form, viscosity: Number(e.target.value) })} /></label>
        </div>
        <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Verdict</span>
          <select className={cls} value={form.verdict} onChange={(e) => setForm({ ...form, verdict: e.target.value })}>{['PASSED', 'REJECTED', 'PENDING'].map((t) => <option key={t}>{t}</option>)}</select></label>
        {err && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{err}</p>}
        <div className="flex justify-end gap-2"><Button variant="ghost" onClick={onClose}>Batal</Button><Button onClick={() => { setErr(''); save.mutate(); }} disabled={save.isPending}>Simpan &amp; Set Status</Button></div>
      </div>
    </Modal>
  );
}
