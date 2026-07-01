import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { NAV, type NavGroup } from '../lib/catalog';
import { useAuth } from '../store/auth';
import { ConfirmDialog } from './ui';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const { user, logout, can } = useAuth();
  const [open, setOpen] = useState(true);       // desktop collapse
  const [mobileOpen, setMobileOpen] = useState(false); // mobile drawer
  const [confirmLogout, setConfirmLogout] = useState(false);
  const loc = useLocation();
  const current = NAV.flatMap((g) => g.items).find((i) => i.path === loc.pathname);

  const visibleGroups = NAV.map((g) => ({ ...g, items: g.items.filter((i) => can(i.perm)) })).filter((g) => g.items.length);

  const Nav = ({ onNavigate }: { onNavigate?: () => void }) => (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 px-5 py-5 text-lg font-black text-white">
        <span className="text-2xl">🌶️</span> ERP KOKITA
      </div>
      <nav className="flex-1 overflow-y-auto px-3 pb-6">
        {(visibleGroups as (NavGroup & { items: any[] })[]).map((g) => (
          <div key={g.label} className="mb-4">
            <div className="flex items-center gap-2 px-2 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              <span className="h-2 w-2 rounded-full" style={{ background: g.accent }} />{g.label}
            </div>
            {g.items.map((i) => (
              <NavLink key={i.path} to={i.path} end={i.path === '/'} onClick={onNavigate}
                className={({ isActive }) => `mb-0.5 flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${isActive ? 'bg-chili-600 font-semibold text-white shadow' : 'hover:bg-slate-800 hover:text-white'}`}>
                <span className="text-base">{i.icon}</span> {i.label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Sidebar — desktop */}
      <aside className={`${open ? 'w-64' : 'w-0'} sticky top-0 hidden h-screen shrink-0 overflow-hidden bg-slate-900 text-slate-300 transition-all lg:block`}>
        <Nav />
      </aside>

      {/* Sidebar — mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-72 overflow-y-auto bg-slate-900 text-slate-300 shadow-2xl animate-fadeup">
            <Nav onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur sm:px-6">
          {/* desktop collapse */}
          <button onClick={() => setOpen((o) => !o)} className="hidden rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:block">☰</button>
          {/* mobile drawer toggle */}
          <button onClick={() => setMobileOpen(true)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden">☰</button>
          <div className="truncate text-sm font-semibold text-slate-700">{current?.label ?? 'ERP KOKITA'}</div>
          <div className="ml-auto flex items-center gap-2 sm:gap-4">
            <div className="hidden text-right sm:block">
              <div className="text-sm font-semibold text-slate-700">{user?.fullName}</div>
              <div className="text-xs text-chili-600">{user?.role.name}</div>
            </div>
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-chili-500 to-turmeric-500 font-bold text-white">
              {user?.fullName?.[0] ?? 'K'}
            </div>
            <button onClick={() => setConfirmLogout(true)} className="flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600">
              <span>↩</span> <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>

      <ConfirmDialog
        open={confirmLogout}
        onClose={() => setConfirmLogout(false)}
        onConfirm={logout}
        tone="danger"
        icon="👋"
        title="Keluar dari ERP KOKITA?"
        message={<>Sesi <b>{user?.fullName}</b> akan diakhiri. Anda perlu login kembali untuk masuk.</>}
        confirmLabel="Ya, Keluar"
        cancelLabel="Tetap di Sini"
      />
    </div>
  );
}
