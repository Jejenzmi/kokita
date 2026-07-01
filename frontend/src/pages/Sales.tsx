import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api, apiError } from '../lib/api';
import { Card, Button, Modal, Spinner, StatusBadge, fmtMoney, fmtNumber } from '../components/ui';
import { LineItems, type Line } from '../components/LineItems';
import { Header } from './ResourcePage';
import { ALL_ITEMS } from '../lib/catalog';
import { useAuth } from '../store/auth';

export default function Sales() {
  const item = ALL_ITEMS.find((i) => i.path === '/sales-orders')!;
  const qc = useQueryClient();
  const can = useAuth((s) => s.can);
  const [create, setCreate] = useState(false);
  const [msg, setMsg] = useState('');

  const { data, isLoading } = useQuery({ queryKey: ['sos'], queryFn: async () => (await api.get('/sales-orders')).data.data as any[] });
  const refresh = () => qc.invalidateQueries({ queryKey: ['sos'] });
  const action = useMutation({
    mutationFn: async ({ id, verb }: { id: string; verb: string }) => (await api.post(`/sales/orders/${id}/${verb}`, {})).data,
    onSuccess: (_d, v) => {
      const m: Record<string, string> = { confirm: '✅ SO dikonfirmasi.', deliver: '🚚 Dikirim — stok keluar FEFO & jurnal HPP dibukukan.', invoice: '🧾 Faktur AR + jurnal pendapatan/PPN dibuat.' };
      setMsg(m[v.verb]); refresh();
    },
    onError: (e) => setMsg(apiError(e)),
  });

  return (
    <div className="animate-fadeup">
      <Header item={item} subtitle="Order → Konfirmasi → Kirim (FEFO + HPP) → Faktur (PPN + VA)" />
      <Card className="overflow-hidden">
        <div className="flex items-center gap-3 border-b border-slate-100 p-4">
          <span className="text-sm text-slate-400">{data?.length ?? 0} sales order</span>
          {can('sales.order.create') && <Button className="ml-auto" onClick={() => setCreate(true)}>+ Sales Order</Button>}
        </div>
        {msg && <div className="border-b border-slate-100 bg-chili-50 px-4 py-2 text-sm text-chili-700">{msg}</div>}
        {isLoading ? <Spinner /> : (data?.length ?? 0) === 0 ? <div className="p-12 text-center text-slate-400">Belum ada Sales Order.</div> : (
          <table className="w-full text-sm">
            <thead><tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-400">
              <th className="px-4 py-3">Nomor</th><th className="px-4 py-3">Pelanggan</th><th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Status</th><th className="px-4 py-3">Aksi</th>
            </tr></thead>
            <tbody>
              {data!.map((so) => (
                <tr key={so.id} className="border-b border-slate-100">
                  <td className="px-4 py-3 font-medium text-slate-700">{so.number}</td>
                  <td className="px-4 py-3">{so.customer?.name}</td>
                  <td className="px-4 py-3">{fmtMoney(so.total)}</td>
                  <td className="px-4 py-3"><StatusBadge value={so.status} /></td>
                  <td className="px-4 py-3"><div className="flex gap-2">
                    {so.status === 'DRAFT' && can('sales.order.update') && <Button variant="soft" onClick={() => action.mutate({ id: so.id, verb: 'confirm' })}>Konfirmasi</Button>}
                    {so.status === 'CONFIRMED' && can('sales.order.update') && <Button variant="soft" onClick={() => action.mutate({ id: so.id, verb: 'deliver' })}>Kirim</Button>}
                    {so.status === 'DELIVERED' && can('finance.invoice.create') && <Button variant="soft" onClick={() => action.mutate({ id: so.id, verb: 'invoice' })}>Buat Faktur</Button>}
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
      {create && <CreateSO onClose={() => setCreate(false)} onSaved={() => { setCreate(false); refresh(); }} />}
    </div>
  );
}

function CreateSO({ onClose, onSaved }: { onClose: () => void; onSaved: () => void }) {
  const { data: customers } = useQuery({ queryKey: ['cust'], queryFn: async () => (await api.get('/customers')).data.data });
  const { data: products } = useQuery({ queryKey: ['prodFg'], queryFn: async () => (await api.get('/products', { params: { type: 'FINISHED_GOOD' } })).data.data });
  const [customerId, setCustomerId] = useState('');
  const [lines, setLines] = useState<Line[]>([{ productId: '', qty: 1, price: 0 }]);
  const [err, setErr] = useState('');
  const cls = 'w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-chili-400';

  const save = useMutation({
    mutationFn: async () => (await api.post('/sales/orders', { customerId, taxRate: 11, lines: lines.filter((l) => l.productId) })).data,
    onSuccess: onSaved, onError: (e) => setErr(apiError(e)),
  });

  return (
    <Modal open onClose={onClose} icon="🧺" title="Buat Sales Order" wide>
      <div className="space-y-4">
        <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Pelanggan *</span>
          <select className={cls} value={customerId} onChange={(e) => setCustomerId(e.target.value)}>
            <option value="">— pilih —</option>{(customers ?? []).map((c: any) => <option key={c.id} value={c.id}>{c.name} ({c.channel})</option>)}
          </select></label>
        <LineItems products={products ?? []} lines={lines} setLines={setLines} autoPrice />
        <div className="text-right text-sm text-slate-500">Subtotal: <b>{fmtMoney(lines.reduce((t, l) => t + l.qty * (l.price ?? 0), 0))}</b> + PPN 11%</div>
        {err && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{err}</p>}
        <div className="flex justify-end gap-2"><Button variant="ghost" onClick={onClose}>Batal</Button><Button onClick={() => { setErr(''); save.mutate(); }} disabled={save.isPending}>Simpan SO</Button></div>
      </div>
    </Modal>
  );
}
