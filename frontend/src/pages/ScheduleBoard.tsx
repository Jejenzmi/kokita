import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api, apiError } from '../lib/api';
import { Card, Button, Spinner } from '../components/ui';
import { Header } from './ResourcePage';
import { ALL_ITEMS } from '../lib/catalog';
import { useAuth } from '../store/auth';

const LANE_COLORS = ['#7c3aed', '#0891b2', '#c81f06', '#d97706', '#16a34a', '#2563eb'];

export default function ScheduleBoard() {
  const item = ALL_ITEMS.find((i) => i.path === '/schedule')!;
  const qc = useQueryClient();
  const can = useAuth((s) => s.can);
  const [msg, setMsg] = useState('');

  const { data, isLoading } = useQuery({ queryKey: ['gantt'], queryFn: async () => (await api.get('/ppc/schedule/gantt')).data.data as any[] });

  const run = useMutation({
    mutationFn: async () => (await api.post('/ppc/schedule/run', {})).data.data,
    onSuccess: (r) => { setMsg(`✅ ${r.scheduled} operasi dijadwalkan ulang (finite-capacity, per mesin).`); qc.invalidateQueries({ queryKey: ['gantt'] }); },
    onError: (e) => setMsg(apiError(e)),
  });

  const allTasks = (data ?? []).flatMap((l) => l.tasks).filter((t: any) => t.start && t.end);
  const minT = allTasks.length ? Math.min(...allTasks.map((t: any) => new Date(t.start).getTime())) : 0;
  const maxT = allTasks.length ? Math.max(...allTasks.map((t: any) => new Date(t.end).getTime())) : 1;
  const span = Math.max(1, maxT - minT);
  const pos = (t: string) => ((new Date(t).getTime() - minT) / span) * 100;
  const width = (s: string, e: string) => Math.max(1.5, ((new Date(e).getTime() - new Date(s).getTime()) / span) * 100);

  // Axis ticks (day boundaries)
  const days: { label: string; left: number }[] = [];
  if (allTasks.length) {
    const d = new Date(minT); d.setHours(0, 0, 0, 0);
    for (let i = 0; i < 60 && d.getTime() <= maxT; i++) {
      days.push({ label: d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' }), left: pos(d.toISOString()) });
      d.setDate(d.getDate() + 1);
    }
  }

  return (
    <div className="animate-fadeup">
      <Header item={item} subtitle="Gantt penjadwalan hingga per mesin (finite-capacity, hormati routing & shift)" />
      <Card className="mb-4 flex items-center gap-3 p-4">
        <span className="text-sm text-slate-500">Jadwal dihitung dengan sequencing per work center + presedensi operasi.</span>
        {can('production.plan.update') && <Button className="ml-auto" onClick={() => { setMsg(''); run.mutate(); }} disabled={run.isPending}>🔄 Jadwalkan Ulang (Finite Capacity)</Button>}
      </Card>
      {msg && <div className="mb-4 rounded-xl bg-chili-50 px-4 py-2 text-sm text-chili-700">{msg}</div>}

      {isLoading ? <Spinner /> : allTasks.length === 0 ? (
        <Card className="p-12 text-center text-slate-400">Belum ada jadwal. Rilis MPS → Work Order, lalu klik “Jadwalkan Ulang”.</Card>
      ) : (
        <Card className="overflow-x-auto p-5">
          <div className="min-w-[720px]">
            {/* axis */}
            <div className="relative mb-2 ml-40 h-5 border-b border-slate-200">
              {days.map((d, i) => (
                <div key={i} className="absolute top-0 -translate-x-1/2 text-[10px] text-slate-400" style={{ left: `${d.left}%` }}>
                  <div className="mx-auto mb-1 h-2 w-px bg-slate-200" />{d.label}
                </div>
              ))}
            </div>
            {/* lanes */}
            {(data ?? []).filter((l) => l.tasks.length).map((lane, li) => (
              <div key={lane.code} className="mb-2 flex items-center">
                <div className="w-40 shrink-0 pr-3 text-right text-sm font-semibold text-slate-600">{lane.workCenter}</div>
                <div className="relative h-9 flex-1 rounded-lg bg-slate-50">
                  {lane.tasks.map((t: any) => (
                    <div key={t.id}
                      title={`${t.wo} · ${t.name}\n${new Date(t.start).toLocaleString('id-ID')} → ${new Date(t.end).toLocaleString('id-ID')}\n${t.plannedMins} menit`}
                      className="absolute top-1 flex h-7 items-center overflow-hidden rounded-md px-1.5 text-[10px] font-semibold text-white shadow-sm"
                      style={{ left: `${pos(t.start)}%`, width: `${width(t.start, t.end)}%`, background: t.status === 'IN_PROGRESS' ? '#f59e0b' : LANE_COLORS[li % LANE_COLORS.length] }}>
                      <span className="truncate">{t.wo.split('-').slice(-1)[0]}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate-400">Tiap batang = 1 operasi pada satu work center. Hover untuk detail waktu. Batang di lajur yang sama tidak tumpang-tindih (kapasitas mesin terbatas).</p>
        </Card>
      )}
    </div>
  );
}
