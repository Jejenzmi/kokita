import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api, apiError } from '../lib/api';
import { Card, Button, Spinner, fmtDate } from '../components/ui';
import { Header } from './ResourcePage';
import { ALL_ITEMS } from '../lib/catalog';
import { useAuth } from '../store/auth';

const DOW = [['0', 'Min'], ['1', 'Sen'], ['2', 'Sel'], ['3', 'Rab'], ['4', 'Kam'], ['5', 'Jum'], ['6', 'Sab']];

export default function WorkCalendar() {
  const item = ALL_ITEMS.find((i) => i.path === '/calendar')!;
  const qc = useQueryClient();
  const can = useAuth((s) => s.can);
  const [msg, setMsg] = useState('');
  const [add, setAdd] = useState({ date: '', name: '' });

  const { data, isLoading } = useQuery({ queryKey: ['calendar'], queryFn: async () => (await api.get('/ppc/calendar')).data.data });
  const refresh = () => qc.invalidateQueries({ queryKey: ['calendar'] });

  const setDays = useMutation({ mutationFn: async (days: number[]) => (await api.put('/ppc/calendar', { workingWeekdays: days })).data, onSuccess: () => { setMsg('✅ Hari kerja disimpan.'); refresh(); }, onError: (e) => setMsg(apiError(e)) });
  const addHoliday = useMutation({ mutationFn: async () => (await api.post('/holidays', add)).data, onSuccess: () => { setAdd({ date: '', name: '' }); refresh(); }, onError: (e) => setMsg(apiError(e)) });
  const delHoliday = useMutation({ mutationFn: async (id: string) => (await api.delete(`/holidays/${id}`)).data, onSuccess: refresh });

  if (isLoading) return <Spinner />;
  const working: number[] = data.workingWeekdays;
  const toggle = (d: number) => setDays.mutate(working.includes(d) ? working.filter((x) => x !== d) : [...working, d].sort());

  return (
    <div className="animate-fadeup">
      <Header item={item} subtitle="Hari kerja & libur — memengaruhi kapasitas & penjadwalan finite-capacity" />
      {msg && <div className="mb-4 rounded-xl bg-chili-50 px-4 py-2 text-sm text-chili-700">{msg}</div>}
      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="mb-3 font-bold text-slate-700">Hari Kerja</h3>
          <div className="flex flex-wrap gap-2">
            {DOW.map(([v, label]) => {
              const on = working.includes(Number(v));
              return (
                <button key={v} disabled={!can('production.plan.update')} onClick={() => toggle(Number(v))}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${on ? 'bg-purple-600 text-white shadow' : 'bg-slate-100 text-slate-400'}`}>
                  {label}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-slate-400">Hari yang tidak aktif dianggap libur mingguan dan tidak dihitung sebagai kapasitas.</p>
        </Card>

        <Card className="overflow-hidden">
          <div className="border-b border-slate-100 p-4 font-bold text-slate-700">Hari Libur Nasional / Perusahaan</div>
          {can('production.plan.create') && (
            <div className="flex flex-wrap gap-2 border-b border-slate-100 p-4">
              <input type="date" value={add.date} onChange={(e) => setAdd({ ...add, date: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <input placeholder="Nama libur" value={add.name} onChange={(e) => setAdd({ ...add, name: e.target.value })} className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <Button onClick={() => add.date && add.name && addHoliday.mutate()}>+ Tambah</Button>
            </div>
          )}
          <div className="divide-y divide-slate-50">
            {(data.holidays ?? []).length === 0 ? <div className="p-6 text-center text-sm text-slate-400">Belum ada hari libur.</div> :
              data.holidays.map((h: any) => (
                <div key={h.id} className="flex items-center gap-3 px-4 py-2.5 text-sm">
                  <span className="font-medium text-slate-700">{fmtDate(h.date)}</span>
                  <span className="text-slate-500">{h.name}</span>
                  {can('production.plan.delete') && <button onClick={() => delHoliday.mutate(h.id)} className="ml-auto text-slate-300 hover:text-red-500">✕</button>}
                </div>
              ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
