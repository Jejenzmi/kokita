import { useState } from 'react';
import { api, apiError } from '../lib/api';
import { useAuth } from '../store/auth';

const DEMO = [
  ['admin', 'Direksi / Admin'], ['finance_controller', 'Finance'],
  ['production_manager', 'Produksi'], ['qa_manager', 'QA/QC'], ['b2b_sales', 'Sales'],
];

export default function Login() {
  const setSession = useAuth((s) => s.setSession);
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(''); setLoading(true);
    try {
      const r = await api.post('/auth/login', { username, password });
      setSession(r.data.data);
    } catch (e) { setErr(apiError(e)); } finally { setLoading(false); }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-grain p-4" style={{ background: 'radial-gradient(1200px 600px at 80% -10%, #ffe9c7 0%, transparent 60%), #fbf5ea' }}>
      <div className="grid w-full max-w-4xl overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_-20px_rgba(112,11,0,0.35)] ring-1 ring-chili-900/10 md:grid-cols-2 animate-popin">

        {/* ── LABEL PANEL (kemasan produk) ── */}
        <div className="relative hidden flex-col bg-chili-700 p-7 text-cream md:flex" style={{ color: '#fdf3e3' }}>
          <div className="pointer-events-none absolute inset-3 rounded-[20px] border-2 border-turmeric-400/50" />
          <div className="pointer-events-none absolute inset-4 rounded-[16px] border border-turmeric-400/30" />

          <div className="relative z-10 flex h-full flex-col items-center text-center">
            <div className="mt-2 text-[11px] font-bold uppercase tracking-[0.4em] text-turmeric-300">Sejak 2026 · Karawang</div>
            <div className="mt-4 font-serif text-6xl font-black leading-none tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>KOKITA</div>
            <div className="mt-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-turmeric-200">
              <span>★</span> Sambal · Bumbu · Saus <span>★</span>
            </div>

            <div className="my-6 text-7xl drop-shadow">🌶️</div>

            <div className="rounded-full border border-turmeric-400/40 px-5 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-turmeric-200">
              Enterprise ERP System
            </div>
            <p className="mt-4 max-w-[16rem] text-sm leading-relaxed text-cream/80" style={{ color: '#f3e2c6' }}>
              Hulu ke hilir dalam satu sistem — dari cabai segar hingga sampai ke tangan distributor.
            </p>

            <div className="mt-auto flex w-full items-center justify-center gap-3 pt-6">
              {['HALAL', 'BPOM', 'ISO 22000'].map((s) => (
                <div key={s} className="grid h-14 w-14 place-items-center rounded-full border-2 border-turmeric-400/50 text-[9px] font-black uppercase leading-tight text-turmeric-200">
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* wax stamp */}
          <div className="absolute -right-3 top-6 rotate-12 rounded-lg bg-turmeric-500 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-chili-900 shadow-lg">
            Batch v1.0
          </div>
        </div>

        {/* ── FORM PANEL ── */}
        <div className="bg-grain p-8 sm:p-10">
          <div className="mb-6 flex items-center gap-2 md:hidden">
            <span className="text-3xl">🌶️</span>
            <span className="font-serif text-2xl font-black tracking-tight text-chili-700" style={{ fontFamily: 'Georgia, serif' }}>KOKITA</span>
          </div>

          <h2 className="font-serif text-3xl font-bold text-slate-800" style={{ fontFamily: 'Georgia, serif' }}>Selamat datang kembali</h2>
          <p className="mt-1.5 text-sm text-slate-500">Masuk ke ruang kerja operasional pabrik Anda.</p>

          <form onSubmit={submit} className="mt-8 space-y-6">
            <div className="group relative">
              <input id="u" value={username} onChange={(e) => setUsername(e.target.value)} placeholder=" "
                className="peer w-full border-0 border-b-2 border-slate-200 bg-transparent px-1 pb-2 pt-5 text-slate-800 outline-none transition focus:border-chili-500" />
              <label htmlFor="u" className="pointer-events-none absolute left-1 top-4 text-slate-400 transition-all peer-focus:top-0 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-chili-600 peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs">Username</label>
            </div>
            <div className="group relative">
              <input id="p" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder=" "
                className="peer w-full border-0 border-b-2 border-slate-200 bg-transparent px-1 pb-2 pt-5 text-slate-800 outline-none transition focus:border-chili-500" />
              <label htmlFor="p" className="pointer-events-none absolute left-1 top-4 text-slate-400 transition-all peer-focus:top-0 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-chili-600 peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs">Password</label>
            </div>

            {err && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">⚠ {err}</p>}

            <button disabled={loading}
              className="group relative w-full overflow-hidden rounded-xl bg-chili-600 py-3 font-bold text-white shadow-lg shadow-chili-600/30 transition hover:bg-chili-700 disabled:opacity-50">
              <span className="relative z-10">{loading ? 'Memproses…' : 'Masuk ke Dashboard'}</span>
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </button>
          </form>

          <div className="mt-8 border-t border-dashed border-slate-200 pt-5">
            <p className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-slate-400">Coba sebagai · password <code className="text-chili-600">admin123</code></p>
            <div className="flex flex-wrap gap-2">
              {DEMO.map(([u, label]) => (
                <button key={u} onClick={() => { setUsername(u); setPassword('admin123'); }}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${username === u ? 'border-chili-400 bg-chili-50 text-chili-700' : 'border-slate-200 text-slate-500 hover:border-chili-300 hover:text-chili-600'}`}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
