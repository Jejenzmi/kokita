import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { Card, Spinner, fmtMoney, fmtNumber } from '../components/ui';
import { useAuth } from '../store/auth';

export default function Dashboard() {
  const user = useAuth((s) => s.user);
  const { data, isLoading } = useQuery({
    queryKey: ['bi-dashboard'],
    queryFn: async () => (await api.get('/bi/dashboard')).data.data,
  });

  if (isLoading) return <Spinner />;
  const k = data.kpi;

  return (
    <div className="animate-fadeup space-y-6">
      <div className="rounded-2xl bg-gradient-to-r from-chili-600 to-turmeric-500 p-6 text-white shadow">
        <h1 className="text-2xl font-black">Selamat datang, {user?.fullName?.split(' ')[0]} 👋</h1>
        <p className="mt-1 text-white/80">Ringkasan operasional pabrik KOKITA secara real-time.</p>
      </div>

      {/* KPI grid */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Kpi label="Penjualan (Confirmed+)" value={fmtMoney(k.salesTotal)} sub={`${k.salesCount} order`} icon="💰" accent="from-green-500 to-emerald-600" />
        <Kpi label="Margin Laba Kotor" value={`${fmtNumber(k.grossMargin)}%`} sub={`Rev ${fmtMoney(k.revenue)}`} icon="📈" accent="from-chili-500 to-chili-700" />
        <Kpi label="Rata-rata OEE Pabrik" value={`${fmtNumber(k.avgOee)}%`} sub="Overall Equipment Eff." icon="⚙️" accent="from-violet-500 to-purple-700" />
        <Kpi label="Piutang Beredar" value={fmtMoney(k.arOutstanding)} sub="Account Receivable" icon="🧾" accent="from-blue-500 to-indigo-600" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Gross margin breakdown */}
        <Card className="p-5 lg:col-span-2">
          <h3 className="mb-4 font-bold text-slate-700">Pendapatan vs HPP</h3>
          <Bar label="Pendapatan Penjualan" value={k.revenue} max={Math.max(k.revenue, 1)} color="#16a34a" />
          <Bar label="Harga Pokok Penjualan (COGS)" value={k.cogs} max={Math.max(k.revenue, 1)} color="#c81f06" />
          <Bar label="Laba Kotor" value={k.revenue - k.cogs} max={Math.max(k.revenue, 1)} color="#f59e0b" />
          <p className="mt-3 text-xs text-slate-400">HPP ditarik real-time dari biaya bahan baku + tenaga kerja langsung + overhead produksi.</p>
        </Card>

        {/* Alerts */}
        <Card className="p-5">
          <h3 className="mb-4 font-bold text-slate-700">Perlu Perhatian</h3>
          <Alert icon="🔬" label="Batch menunggu QC" value={k.quarantine} tone={k.quarantine ? 'warn' : 'ok'} />
          <Alert icon="📜" label="Dokumen akan kedaluwarsa" value={k.expiringDocs} tone={k.expiringDocs ? 'warn' : 'ok'} />
          <Alert icon="⚠️" label="Komplain terbuka" value={k.openComplaints} tone={k.openComplaints ? 'warn' : 'ok'} />
          <Alert icon="✅" label="Work Order selesai" value={k.woDone} tone="ok" />
          <Alert icon="🤝" label="Pelanggan aktif" value={k.customers} tone="ok" />
          <Alert icon="🏭" label="Pemasok aktif" value={k.suppliers} tone="ok" />
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* OEE per machine */}
        <Card className="p-5">
          <h3 className="mb-4 font-bold text-slate-700">OEE per Mesin (EAM)</h3>
          {data.machines.map((m: any) => (
            <Bar key={m.name} label={`${m.name} · ${m.status}`} value={Number(m.oee)} max={100} color={Number(m.oee) > 85 ? '#16a34a' : Number(m.oee) > 75 ? '#f59e0b' : '#c81f06'} suffix="%" />
          ))}
        </Card>

        {/* Top inventory value */}
        <Card className="p-5">
          <h3 className="mb-4 font-bold text-slate-700">Nilai Persediaan Teratas</h3>
          {data.topInventory.length === 0 ? <p className="text-sm text-slate-400">Belum ada stok.</p> :
            data.topInventory.map((p: any) => (
              <Bar key={p.name} label={p.name} value={p.value} max={data.topInventory[0].value} color="#0891b2" money />
            ))}
        </Card>
      </div>
    </div>
  );
}

function Kpi({ label, value, sub, icon, accent }: { label: string; value: string; sub: string; icon: string; accent: string }) {
  return (
    <Card className="overflow-hidden p-5">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</div>
          <div className="mt-2 text-2xl font-black text-slate-800">{value}</div>
          <div className="mt-1 text-xs text-slate-400">{sub}</div>
        </div>
        <div className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${accent} text-xl text-white shadow`}>{icon}</div>
      </div>
    </Card>
  );
}

function Bar({ label, value, max, color, money, suffix = '' }: { label: string; value: number; max: number; color: string; money?: boolean; suffix?: string }) {
  const pct = Math.max(2, Math.min(100, (value / (max || 1)) * 100));
  return (
    <div className="mb-3">
      <div className="mb-1 flex justify-between text-xs">
        <span className="font-medium text-slate-600">{label}</span>
        <span className="font-semibold text-slate-700">{money ? fmtMoney(value) : fmtNumber(value) + suffix}</span>
      </div>
      <div className="h-2.5 w-full rounded-full bg-slate-100">
        <div className="h-2.5 rounded-full transition-all" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

function Alert({ icon, label, value, tone }: { icon: string; label: string; value: number; tone: 'ok' | 'warn' }) {
  return (
    <div className="mb-2 flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-2">
      <span className="text-lg">{icon}</span>
      <span className="flex-1 text-sm text-slate-600">{label}</span>
      <span className={`rounded-full px-2.5 py-0.5 text-sm font-bold ${tone === 'warn' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>{value}</span>
    </div>
  );
}
