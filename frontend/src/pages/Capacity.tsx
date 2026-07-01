import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { Card, Spinner, fmtNumber } from '../components/ui';
import { Header } from './ResourcePage';
import { ALL_ITEMS } from '../lib/catalog';

function iso(d: Date) { return d.toISOString().slice(0, 10); }

export default function Capacity() {
  const item = ALL_ITEMS.find((i) => i.path === '/capacity')!;
  const [from, setFrom] = useState(iso(new Date()));
  const [to, setTo] = useState(iso(new Date(Date.now() + 30 * 86400000)));
  const { data, isLoading } = useQuery({ queryKey: ['capacity', from, to], queryFn: async () => (await api.get('/ppc/capacity', { params: { from, to } })).data.data as any[] });

  return (
    <div className="animate-fadeup">
      <Header item={item} subtitle="Beban Work Order vs kapasitas mesin per stasiun kerja (finite capacity)" />
      <Card className="mb-4 p-4">
        <div className="flex flex-wrap items-end gap-3 text-sm">
          <label><span className="mb-1 block font-medium text-slate-600">Dari</span><input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2" /></label>
          <label><span className="mb-1 block font-medium text-slate-600">Sampai</span><input type="date" value={to} onChange={(e) => setTo(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2" /></label>
        </div>
      </Card>

      {isLoading ? <Spinner /> : (
        <Card className="p-5">
          {(data ?? []).map((c) => {
            const width = Math.min(100, c.utilization);
            const color = c.overloaded ? '#dc2626' : c.utilization > 80 ? '#f59e0b' : '#16a34a';
            return (
              <div key={c.code} className="mb-4">
                <div className="mb-1 flex justify-between text-sm">
                  <span className="font-medium text-slate-700">{c.workCenter} <span className="text-xs text-slate-400">({c.operations} operasi)</span></span>
                  <span className="font-semibold" style={{ color }}>{c.utilization}% {c.overloaded && '⚠ OVERLOAD'}</span>
                </div>
                <div className="h-3 w-full rounded-full bg-slate-100">
                  <div className="h-3 rounded-full transition-all" style={{ width: `${Math.max(2, width)}%`, background: color }} />
                </div>
                <div className="mt-0.5 text-xs text-slate-400">Beban {fmtNumber(c.loadMins)} mnt / kapasitas {fmtNumber(c.capacityMins)} mnt · {c.shiftsPerDay} shift×{c.minsPerShift}m×{c.efficiency}% = {fmtNumber(c.dailyMins)} mnt/hari · {c.workingDays} hari kerja</div>
              </div>
            );
          })}
          {(data?.length ?? 0) === 0 && <div className="p-8 text-center text-slate-400">Belum ada work center.</div>}
        </Card>
      )}
    </div>
  );
}
