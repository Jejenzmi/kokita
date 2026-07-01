import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api, apiError } from '../lib/api';
import { Card, Button, Modal, Spinner, StatusBadge, fmtMoney } from '../components/ui';
import { LineItems, type Line } from '../components/LineItems';
import { Header } from './ResourcePage';
import { ALL_ITEMS } from '../lib/catalog';
import { useAuth } from '../store/auth';

export default function Quotations() {
  const item = ALL_ITEMS.find((i) => i.path === '/quotations')!;
  const qc = useQueryClient();
  const can = useAuth((s) => s.can);
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState('');

  const { data, isLoading } = useQuery({ queryKey: ['quotes'], queryFn: async () => (await api.get('/quotations')).data.data as any[] });
  const refresh = () => qc.invalidateQueries({ queryKey: ['quotes'] });

  const convert = useMutation({
    mutationFn: async (id: string) => (await api.post(`/sales/quotations/${id}/to-so`, {})).data.data,
    onSuccess: (so) => { setMsg(`✅ Dikonversi ke Sales Order ${so.number}`); refresh(); },
    onError: (e) => setMsg(apiError(e)),
  });

  return (
    <div className="animate-fadeup">
      <Header item={item} subtitle="Draft penawaran B2B → konversi ke Sales Order" />
      <Card className="overflow-hidden">
        <div className="flex items-center gap-3 border-b border-slate-100 p-4">
          <span className="text-sm text-slate-400">{data?.length ?? 0} penawaran</span>
          {can('sales.quotation.create') && <Button className="ml-auto" onClick={() => setOpen(true)}>+ Penawaran</Button>}
        </div>
        {msg && <div className="border-b border-slate-100 bg-chili-50 px-4 py-2 text-sm text-chili-700">{msg}</div>}
        {isLoading ? <Spinner /> : (data?.length ?? 0) === 0 ? <div className="p-12 text-center text-slate-400">Belum ada penawaran.</div> : (
          <table className="w-full text-sm">
            <thead><tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-400">
              <th className="px-4 py-3">Nomor</th><th className="px-4 py-3">Pelanggan</th><th className="px-4 py-3">Total</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Aksi</th>
            </tr></thead>
            <tbody>
              {data!.map((q) => (
                <tr key={q.id} className="border-b border-slate-100">
                  <td className="px-4 py-3 font-medium text-slate-700">{q.number}</td>
                  <td className="px-4 py-3">{q.customer?.name}</td>
                  <td className="px-4 py-3">{fmtMoney(q.total)}</td>
                  <td className="px-4 py-3"><StatusBadge value={q.status} /></td>
                  <td className="px-4 py-3">{q.status !== 'ACCEPTED' && can('sales.order.create') && <Button variant="soft" onClick={() => convert.mutate(q.id)}>→ Jadikan SO</Button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
      {open && <CreateQuote onClose={() => setOpen(false)} onSaved={() => { setOpen(false); refresh(); }} />}
    </div>
  );
}

function CreateQuote({ onClose, onSaved }: { onClose: () => void; onSaved: () => void }) {
  const { data: customers } = useQuery({ queryKey: ['custQ'], queryFn: async () => (await api.get('/customers')).data.data });
  const { data: products } = useQuery({ queryKey: ['fgQ'], queryFn: async () => (await api.get('/products', { params: { type: 'FINISHED_GOOD' } })).data.data });
  const [customerId, setCustomerId] = useState('');
  const [lines, setLines] = useState<Line[]>([{ productId: '', qty: 1, price: 0 }]);
  const [err, setErr] = useState('');
  const save = useMutation({
    mutationFn: async () => (await api.post('/sales/quotations', { customerId, lines: lines.filter((l) => l.productId) })).data,
    onSuccess: onSaved, onError: (e) => setErr(apiError(e)),
  });
  const cls = 'w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-chili-400';
  return (
    <Modal open onClose={onClose} icon="💬" title="Buat Penawaran" wide>
      <div className="space-y-4">
        <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Pelanggan *</span>
          <select className={cls} value={customerId} onChange={(e) => setCustomerId(e.target.value)}>
            <option value="">— pilih —</option>{(customers ?? []).map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select></label>
        <LineItems products={products ?? []} lines={lines} setLines={setLines} autoPrice />
        {err && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{err}</p>}
        <div className="flex justify-end gap-2"><Button variant="ghost" onClick={onClose}>Batal</Button><Button onClick={() => { setErr(''); save.mutate(); }} disabled={save.isPending}>Simpan</Button></div>
      </div>
    </Modal>
  );
}
