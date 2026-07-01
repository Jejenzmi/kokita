import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api, apiError } from '../lib/api';
import { Card, Button, Modal, Spinner, fmtMoney } from '../components/ui';
import { Header } from './ResourcePage';
import { ALL_ITEMS } from '../lib/catalog';
import { useAuth } from '../store/auth';
import { exportCsv } from '../lib/export';

export default function Payroll() {
  const item = ALL_ITEMS.find((i) => i.path === '/payroll')!;
  const qc = useQueryClient();
  const can = useAuth((s) => s.can);
  const [gen, setGen] = useState(false);
  const [msg, setMsg] = useState('');

  const { data, isLoading } = useQuery({ queryKey: ['payrolls'], queryFn: async () => (await api.get('/payrolls', { params: { take: 500 } })).data.data as any[] });

  return (
    <div className="animate-fadeup">
      <Header item={item} subtitle="Generate gaji dari absensi — Direct Labor otomatis masuk biaya produksi (HPP)" />
      <Card className="overflow-hidden">
        <div className="flex items-center gap-3 border-b border-slate-100 p-4">
          <span className="text-sm text-slate-400">{data?.length ?? 0} slip gaji</span>
          <div className="ml-auto flex gap-2">
            <Button variant="ghost" onClick={() => exportCsv('payroll.csv', item.resource?.columns ?? [{ key: 'number', label: 'Nomor' }], data ?? [])}>⬇ Excel/CSV</Button>
            {can('hr.payroll.create') && <Button onClick={() => setGen(true)}>⚙ Generate Payroll</Button>}
          </div>
        </div>
        {msg && <div className="border-b border-slate-100 bg-chili-50 px-4 py-2 text-sm text-chili-700">{msg}</div>}
        {isLoading ? <Spinner /> : (data?.length ?? 0) === 0 ? <div className="p-12 text-center text-slate-400">Belum ada payroll. Klik “Generate Payroll”.</div> : (
          <table className="w-full text-sm">
            <thead><tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-400">
              <th className="px-4 py-3">Nomor</th><th className="px-4 py-3">Karyawan</th><th className="px-4 py-3">Periode</th>
              <th className="px-4 py-3 text-right">Pokok</th><th className="px-4 py-3 text-right">Lembur</th><th className="px-4 py-3 text-right">Potongan</th><th className="px-4 py-3 text-right">Take Home</th>
            </tr></thead>
            <tbody>
              {data!.map((p) => (
                <tr key={p.id} className="border-b border-slate-100">
                  <td className="px-4 py-3 font-mono text-xs text-slate-500">{p.number}</td>
                  <td className="px-4 py-3 font-medium text-slate-700">{p.employee?.name}</td>
                  <td className="px-4 py-3">{p.period}</td>
                  <td className="px-4 py-3 text-right">{fmtMoney(p.base)}</td>
                  <td className="px-4 py-3 text-right">{fmtMoney(p.overtime)}</td>
                  <td className="px-4 py-3 text-right text-red-500">{fmtMoney(p.deductions)}</td>
                  <td className="px-4 py-3 text-right font-bold text-slate-800">{fmtMoney(p.net)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
      {gen && <GenModal onClose={() => setGen(false)} onDone={(m) => { setGen(false); setMsg(m); qc.invalidateQueries({ queryKey: ['payrolls'] }); }} />}
    </div>
  );
}

function GenModal({ onClose, onDone }: { onClose: () => void; onDone: (m: string) => void }) {
  const [period, setPeriod] = useState('2026-07');
  const [err, setErr] = useState('');
  const gen = useMutation({
    mutationFn: async () => (await api.post('/hr/payroll/generate', { period })).data.data,
    onSuccess: (r) => onDone(`✅ Payroll ${r.period}: ${r.count} karyawan · Direct Labor ${fmtMoney(r.directLaborTotal)} diposting ke akun Biaya TKL (5-2000).`),
    onError: (e) => setErr(apiError(e)),
  });
  const cls = 'w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-chili-400';
  return (
    <Modal open onClose={onClose} icon="💵" title="Generate Payroll" subtitle="Gaji + lembur dari absensi periode">
      <div className="space-y-4">
        <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Periode (YYYY-MM)</span><input className={cls} value={period} onChange={(e) => setPeriod(e.target.value)} placeholder="2026-07" /></label>
        <p className="rounded-xl bg-slate-50 p-3 text-xs text-slate-500">Sistem menghitung gaji pokok + lembur (1,5× tarif/jam dari absensi) − potongan. Gaji karyawan berlabel <b>Direct Labor</b> diposting ke akun <b>5-2000</b> sehingga terserap ke HPP produksi.</p>
        {err && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{err}</p>}
        <div className="flex justify-end gap-2"><Button variant="ghost" onClick={onClose}>Batal</Button><Button onClick={() => { setErr(''); gen.mutate(); }} disabled={gen.isPending}>Generate</Button></div>
      </div>
    </Modal>
  );
}
