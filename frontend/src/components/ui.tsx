import type { ReactNode, MouseEvent as ReactMouseEvent } from 'react';
import { createPortal } from 'react-dom';

export function fmtMoney(v: any): string {
  const n = Number(v ?? 0);
  return 'Rp ' + n.toLocaleString('id-ID', { maximumFractionDigits: 0 });
}
export function fmtNumber(v: any): string {
  return Number(v ?? 0).toLocaleString('id-ID', { maximumFractionDigits: 2 });
}
export function fmtDate(v: any): string {
  if (!v) return '—';
  return new Date(v).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
}

const STATUS_COLOR: Record<string, string> = {
  PASSED: 'bg-green-100 text-green-700', PAID: 'bg-green-100 text-green-700', DONE: 'bg-green-100 text-green-700',
  CONFIRMED: 'bg-green-100 text-green-700', DELIVERED: 'bg-green-100 text-green-700', VALID: 'bg-green-100 text-green-700',
  APPROVED: 'bg-green-100 text-green-700', RUNNING: 'bg-green-100 text-green-700', WON: 'bg-green-100 text-green-700',
  RELEASED: 'bg-green-100 text-green-700', ACCEPTED: 'bg-green-100 text-green-700',
  QUARANTINE: 'bg-amber-100 text-amber-700', PENDING: 'bg-amber-100 text-amber-700', PARTIAL: 'bg-amber-100 text-amber-700',
  EXPIRING: 'bg-amber-100 text-amber-700', SUBMITTED: 'bg-amber-100 text-amber-700', IN_PROGRESS: 'bg-amber-100 text-amber-700',
  TRACING: 'bg-amber-100 text-amber-700', INVESTIGATING: 'bg-amber-100 text-amber-700', TESTING: 'bg-amber-100 text-amber-700',
  MAINTENANCE: 'bg-amber-100 text-amber-700', NEGOTIATION: 'bg-amber-100 text-amber-700', OVERDUE: 'bg-red-100 text-red-700',
  REJECTED: 'bg-red-100 text-red-700', EXPIRED: 'bg-red-100 text-red-700', DOWN: 'bg-red-100 text-red-700',
  CANCELLED: 'bg-gray-200 text-gray-600', LOST: 'bg-red-100 text-red-700', UNPAID: 'bg-red-100 text-red-700',
  DRAFT: 'bg-gray-100 text-gray-600', PLANNED: 'bg-blue-100 text-blue-700', OPEN: 'bg-blue-100 text-blue-700',
  CONVERTED: 'bg-blue-100 text-blue-700', INVOICED: 'bg-blue-100 text-blue-700', SENT: 'bg-blue-100 text-blue-700',
};

export function StatusBadge({ value }: { value: string }) {
  const cls = STATUS_COLOR[value] ?? 'bg-slate-100 text-slate-600';
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${cls}`}>{value}</span>;
}

export function Badge({ value }: { value: string }) {
  return <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">{value}</span>;
}

export function Card({ children, className = '', onClick }: { children: ReactNode; className?: string; onClick?: (e: ReactMouseEvent) => void }) {
  return <div onClick={onClick} className={`rounded-2xl border border-slate-200 bg-white shadow-sm ${className}`}>{children}</div>;
}

export function Button({ children, onClick, variant = 'primary', type = 'button', disabled, className = '' }: {
  children: ReactNode; onClick?: () => void; variant?: 'primary' | 'ghost' | 'danger' | 'soft'; type?: 'button' | 'submit'; disabled?: boolean; className?: string;
}) {
  const styles = {
    primary: 'bg-chili-600 text-white hover:bg-chili-700 shadow-sm',
    danger: 'bg-red-600 text-white hover:bg-red-700',
    soft: 'bg-chili-50 text-chili-700 hover:bg-chili-100',
    ghost: 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50',
  }[variant];
  return (
    <button type={type} onClick={onClick} disabled={disabled}
      className={`rounded-xl px-4 py-2 text-sm font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed ${styles} ${className}`}>
      {children}
    </button>
  );
}

export function Modal({ open, onClose, title, subtitle, icon = '🌶️', children, wide }: { open: boolean; onClose: () => void; title: string; subtitle?: string; icon?: string; children: ReactNode; wide?: boolean }) {
  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className={`flex max-h-[90vh] w-full ${wide ? 'max-w-3xl' : 'max-w-lg'} flex-col overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/5 animate-popin`} onClick={(e) => e.stopPropagation()}>
        {/* Gradient header (tetap, tidak ikut scroll) */}
        <div className="relative flex shrink-0 items-center gap-3 bg-gradient-to-r from-chili-600 to-turmeric-500 px-6 py-4 text-white">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/20 text-xl backdrop-blur">{icon}</div>
          <div className="min-w-0">
            <h3 className="truncate text-lg font-bold leading-tight">{title}</h3>
            {subtitle && <p className="truncate text-xs text-white/80">{subtitle}</p>}
          </div>
          <button onClick={onClose} className="ml-auto grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/15 text-white/90 transition hover:bg-white/30">✕</button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto p-6">{children}</div>
      </div>
    </div>,
    document.body,
  );
}

export function ConfirmDialog({ open, onClose, onConfirm, title, message, confirmLabel = 'Ya, Lanjutkan', cancelLabel = 'Batal', tone = 'primary', icon, loading }: {
  open: boolean; onClose: () => void; onConfirm: () => void; title: string; message: ReactNode;
  confirmLabel?: string; cancelLabel?: string; tone?: 'primary' | 'danger'; icon?: string; loading?: boolean;
}) {
  if (!open) return null;
  const ring = tone === 'danger' ? 'from-red-500 to-rose-600' : 'from-chili-500 to-turmeric-500';
  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="w-full max-w-sm overflow-hidden rounded-3xl bg-white p-6 text-center shadow-2xl ring-1 ring-black/5 animate-popin" onClick={(e) => e.stopPropagation()}>
        <div className={`mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br ${ring} text-3xl text-white shadow-lg`}>
          {icon ?? (tone === 'danger' ? '⚠️' : '❓')}
        </div>
        <h3 className="text-lg font-bold text-slate-800">{title}</h3>
        <div className="mt-1.5 text-sm text-slate-500">{message}</div>
        <div className="mt-6 flex gap-2">
          <Button variant="ghost" className="flex-1" onClick={onClose}>{cancelLabel}</Button>
          <Button variant={tone === 'danger' ? 'danger' : 'primary'} className="flex-1" onClick={onConfirm} disabled={loading}>
            {loading ? 'Memproses…' : confirmLabel}
          </Button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export function Spinner() {
  return <div className="flex items-center justify-center p-12 text-slate-400">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-chili-200 border-t-chili-600" />
  </div>;
}

export function EmptyState({ text }: { text: string }) {
  return <div className="p-12 text-center text-slate-400">{text}</div>;
}

export function get(obj: any, path: string): any {
  return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
}
