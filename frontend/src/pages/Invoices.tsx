import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api, apiError } from '../lib/api';
import { Card, Button, Modal, Spinner, StatusBadge, fmtMoney, fmtDate } from '../components/ui';
import { Header } from './ResourcePage';
import { ALL_ITEMS } from '../lib/catalog';
import { useAuth } from '../store/auth';
import { printDocument, download } from '../lib/export';

export default function Invoices() {
  const item = ALL_ITEMS.find((i) => i.path === '/invoices')!;
  const qc = useQueryClient();
  const can = useAuth((s) => s.can);
  const [pay, setPay] = useState<any | null>(null);
  const [msg, setMsg] = useState('');

  const { data, isLoading } = useQuery({ queryKey: ['invoices'], queryFn: async () => (await api.get('/finance/invoices', { params: { type: 'AR' } })).data.data as any[] });
  const flip = useQuery({ queryKey: ['flipStatus'], queryFn: async () => (await api.get('/finance/integrations/status')).data.data });
  const refresh = () => qc.invalidateQueries({ queryKey: ['invoices'] });

  const bill = useMutation({
    mutationFn: async (id: string) => (await api.post(`/finance/invoices/${id}/create-bill`, {})).data.data,
    onSuccess: (b) => { setMsg(`✅ Link pembayaran Flip dibuat. Pembayaran akan otomatis terekonsiliasi saat dana masuk (webhook).`); if (b.linkUrl) window.open(b.linkUrl, '_blank'); refresh(); },
    onError: (e) => setMsg(apiError(e)),
  });
  const check = useMutation({
    mutationFn: async (id: string) => (await api.post(`/finance/invoices/${id}/check-payment`, {})).data.data,
    onSuccess: (r) => { setMsg(`ℹ Status faktur: ${r.status} · dibayar ${fmtMoney(r.paidAmount)}. ${r.note}`); refresh(); },
    onError: (e) => setMsg(apiError(e)),
  });

  async function exportEfaktur() {
    const r = await api.get('/finance/efaktur/csv', { responseType: 'text' });
    download('efaktur-keluaran.csv', r.data, 'text/csv;charset=utf-8');
  }

  async function printInv(inv: any) {
    const full = (await api.get(`/sales-orders`, { params: {} })).data.data.find((s: any) => s.id === inv.soId);
    const lines = full?.lines?.map((l: any) => ({ name: l.product?.name ?? 'Item', qty: Number(l.qty), price: Number(l.price) }))
      ?? [{ name: 'Penjualan', qty: 1, price: Number(inv.subtotal) }];
    printDocument({
      title: 'FAKTUR / INVOICE', number: inv.number, date: inv.issueDate,
      partyLabel: 'Kepada', partyName: inv.customer?.name ?? '-',
      lines, subtotal: Number(inv.subtotal), tax: Number(inv.taxAmount), total: Number(inv.total),
      extra: inv.vaNumber ? `<br><b>Pembayaran:</b> ${inv.vaNumber}` : '',
      footer: 'Terima kasih. Pembayaran dapat dilakukan via transfer/VA/QRIS. — KOKITA',
    });
  }

  return (
    <div className="animate-fadeup">
      <Header item={item} subtitle="Piutang usaha — cetak PDF, buat link bayar (Flip), ekspor e-Faktur" />
      <Card className="overflow-hidden">
        <div className="flex items-center gap-3 border-b border-slate-100 p-4">
          <span className="text-sm text-slate-400">{data?.length ?? 0} faktur AR</span>
          <div className="ml-auto flex gap-2">
            <Button variant="ghost" onClick={exportEfaktur}>⬇ Ekspor e-Faktur (CSV)</Button>
          </div>
        </div>
        {msg && <div className="border-b border-slate-100 bg-chili-50 px-4 py-2 text-sm text-chili-700 break-all">{msg}</div>}
        {!flip.data?.flip && <div className="border-b border-amber-100 bg-amber-50 px-4 py-2 text-xs text-amber-700">ℹ Integrasi Flip belum aktif (butuh FLIP_SECRET_KEY di server). Tombol “Link Bayar” akan aktif setelah kredensial diisi.</div>}
        {isLoading ? <Spinner /> : (data?.length ?? 0) === 0 ? <div className="p-12 text-center text-slate-400">Belum ada faktur.</div> : (
          <table className="w-full text-sm">
            <thead><tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-400">
              <th className="px-4 py-3">Nomor</th><th className="px-4 py-3">Pelanggan</th><th className="px-4 py-3 text-right">Total</th>
              <th className="px-4 py-3 text-right">Dibayar</th><th className="px-4 py-3">Jatuh Tempo</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Aksi</th>
            </tr></thead>
            <tbody>
              {data!.map((inv) => (
                <tr key={inv.id} className="border-b border-slate-100">
                  <td className="px-4 py-3 font-medium text-slate-700">{inv.number}</td>
                  <td className="px-4 py-3">{inv.customer?.name}</td>
                  <td className="px-4 py-3 text-right">{fmtMoney(inv.total)}</td>
                  <td className="px-4 py-3 text-right">{fmtMoney(inv.paidAmount)}</td>
                  <td className="px-4 py-3">{fmtDate(inv.dueDate)}</td>
                  <td className="px-4 py-3"><StatusBadge value={inv.status} /></td>
                  <td className="px-4 py-3"><div className="flex gap-1.5">
                    <Button variant="ghost" onClick={() => printInv(inv)}>🖨 PDF</Button>
                    {inv.status !== 'PAID' && can('finance.payment.create') && <Button variant="soft" onClick={() => setPay(inv)}>Bayar</Button>}
                    {inv.status !== 'PAID' && flip.data?.flip && can('finance.payment.create') && (
                      inv.flipLinkUrl
                        ? <><a href={inv.flipLinkUrl} target="_blank" className="rounded-xl border border-slate-200 px-3 py-2 text-sm text-chili-600 hover:bg-chili-50">↗ Link Flip</a>
                            <Button variant="ghost" onClick={() => check.mutate(inv.id)}>Cek Bayar</Button></>
                        : <Button variant="ghost" onClick={() => bill.mutate(inv.id)}>Buat Link Bayar</Button>
                    )}
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
      {pay && <PayModal invoice={pay} onClose={() => setPay(null)} onDone={(m) => { setPay(null); setMsg(m); refresh(); }} />}
    </div>
  );
}

function PayModal({ invoice, onClose, onDone }: { invoice: any; onClose: () => void; onDone: (m: string) => void }) {
  const due = Number(invoice.total) - Number(invoice.paidAmount);
  const [amount, setAmount] = useState(due);
  const [method, setMethod] = useState('TRANSFER');
  const [err, setErr] = useState('');
  const pay = useMutation({
    mutationFn: async () => (await api.post(`/finance/invoices/${invoice.id}/pay`, { amount, method, reference: `${method}-${invoice.number}` })).data,
    onSuccess: () => onDone(`✅ Pembayaran ${fmtMoney(amount)} tercatat & jurnal kas dibukukan.`),
    onError: (e) => setErr(apiError(e)),
  });
  const cls = 'w-full rounded-xl border border-slate-200 px-3 py-2 text-sm';
  return (
    <Modal open onClose={onClose} icon="💰" title={`Bayar ${invoice.number}`} subtitle={`Sisa tagihan ${fmtMoney(due)}`}>
      <div className="space-y-4">
        <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Jumlah</span><input type="number" className={cls} value={amount} onChange={(e) => setAmount(Number(e.target.value))} /></label>
        <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Metode</span>
          <select className={cls} value={method} onChange={(e) => setMethod(e.target.value)}>{['TRANSFER', 'VA', 'QRIS', 'CASH'].map((m) => <option key={m}>{m}</option>)}</select></label>
        {err && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{err}</p>}
        <div className="flex justify-end gap-2"><Button variant="ghost" onClick={onClose}>Batal</Button><Button onClick={() => { setErr(''); pay.mutate(); }} disabled={pay.isPending}>Catat Pembayaran</Button></div>
      </div>
    </Modal>
  );
}
