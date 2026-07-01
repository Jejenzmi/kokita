import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api, apiError } from '../lib/api';
import { Card, Button, Modal, Spinner, StatusBadge, fmtMoney, fmtDate } from '../components/ui';
import { LineItems, type Line } from '../components/LineItems';
import { Header } from './ResourcePage';
import { ALL_ITEMS } from '../lib/catalog';
import { useAuth } from '../store/auth';
import { printDocument } from '../lib/export';

export default function Procurement() {
  const item = ALL_ITEMS.find((i) => i.path === '/purchase-orders')!;
  const qc = useQueryClient();
  const can = useAuth((s) => s.can);
  const [showCreate, setShowCreate] = useState(false);
  const [msg, setMsg] = useState('');

  const { data, isLoading } = useQuery({ queryKey: ['pos'], queryFn: async () => (await api.get('/purchase-orders')).data.data as any[] });
  const refresh = () => qc.invalidateQueries({ queryKey: ['pos'] });

  const action = useMutation({
    mutationFn: async ({ id, verb }: { id: string; verb: string }) => (await api.post(`/procurement/po/${id}/${verb}`, {})).data,
    onSuccess: (_d, v) => { setMsg(`✅ PO berhasil di-${v.verb === 'approve' ? 'setujui' : 'terima (GRN + stok karantina + jurnal AP)'}.`); refresh(); },
    onError: (e) => setMsg(apiError(e)),
  });

  return (
    <div className="animate-fadeup">
      <Header item={item} subtitle="Siklus pembelian: PO → Approval → Penerimaan (GRN)" />
      <Card className="overflow-hidden">
        <div className="flex items-center gap-3 border-b border-slate-100 p-4">
          <span className="text-sm text-slate-400">{data?.length ?? 0} purchase order</span>
          {can('procurement.po.create') && <Button className="ml-auto" onClick={() => setShowCreate(true)}>+ Buat PO</Button>}
        </div>
        {msg && <div className="border-b border-slate-100 bg-chili-50 px-4 py-2 text-sm text-chili-700">{msg}</div>}
        {isLoading ? <Spinner /> : (data?.length ?? 0) === 0 ? <div className="p-12 text-center text-slate-400">Belum ada PO. Buat dari MRP atau manual.</div> : (
          <table className="w-full text-sm">
            <thead><tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-400">
              <th className="px-4 py-3">Nomor</th><th className="px-4 py-3">Pemasok</th><th className="px-4 py-3">Tanggal</th>
              <th className="px-4 py-3">Total</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Aksi</th>
            </tr></thead>
            <tbody>
              {data!.map((po) => (
                <tr key={po.id} className="border-b border-slate-100">
                  <td className="px-4 py-3 font-medium text-slate-700">{po.number}</td>
                  <td className="px-4 py-3">{po.supplier?.name}</td>
                  <td className="px-4 py-3">{fmtDate(po.orderDate)}</td>
                  <td className="px-4 py-3">{fmtMoney(po.total)}</td>
                  <td className="px-4 py-3"><StatusBadge value={po.status} /></td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1.5">
                      <Button variant="ghost" onClick={() => printDocument({
                        title: 'PURCHASE ORDER', number: po.number, date: po.orderDate,
                        partyLabel: 'Pemasok', partyName: po.supplier?.name ?? '-',
                        lines: (po.lines ?? []).map((l: any) => ({ name: l.product?.name ?? 'Item', qty: Number(l.qty), price: Number(l.price) })),
                        subtotal: Number(po.subtotal), tax: Number(po.taxAmount), total: Number(po.total),
                        footer: 'Purchase Order — mohon kirim barang sesuai spesifikasi. — KOKITA',
                      })}>🖨 PDF</Button>
                      {po.status === 'DRAFT' && can('procurement.po.approve') && <Button variant="soft" onClick={() => action.mutate({ id: po.id, verb: 'approve' })}>Setujui</Button>}
                      {po.status === 'APPROVED' && can('procurement.receive') && <Button variant="soft" onClick={() => action.mutate({ id: po.id, verb: 'receive' })}>Terima</Button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
      {showCreate && <CreatePO onClose={() => setShowCreate(false)} onSaved={() => { setShowCreate(false); refresh(); }} />}
    </div>
  );
}

function CreatePO({ onClose, onSaved }: { onClose: () => void; onSaved: () => void }) {
  const { data: suppliers } = useQuery({ queryKey: ['sup'], queryFn: async () => (await api.get('/suppliers')).data.data });
  const { data: products } = useQuery({ queryKey: ['prodRaw'], queryFn: async () => (await api.get('/products', { params: { type: 'RAW_MATERIAL' } })).data.data });
  const [supplierId, setSupplierId] = useState('');
  const [lines, setLines] = useState<Line[]>([{ productId: '', qty: 1, price: 0 }]);
  const [err, setErr] = useState('');

  const save = useMutation({
    mutationFn: async () => (await api.post('/procurement/po', { supplierId, taxRate: 11, lines: lines.filter((l) => l.productId) })).data,
    onSuccess: onSaved, onError: (e) => setErr(apiError(e)),
  });
  const inputCls = 'w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-chili-400';

  return (
    <Modal open onClose={onClose} icon="🛒" title="Buat Purchase Order" wide>
      <div className="space-y-4">
        <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Pemasok *</span>
          <select className={inputCls} value={supplierId} onChange={(e) => setSupplierId(e.target.value)}>
            <option value="">— pilih —</option>{(suppliers ?? []).map((s: any) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </label>
        <LineItems products={products ?? []} lines={lines} setLines={setLines} />
        {err && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{err}</p>}
        <div className="flex justify-end gap-2"><Button variant="ghost" onClick={onClose}>Batal</Button><Button onClick={() => { setErr(''); save.mutate(); }} disabled={save.isPending}>Simpan PO</Button></div>
      </div>
    </Modal>
  );
}
