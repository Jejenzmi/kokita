import type { Column } from '../lib/catalog';
import { StatusBadge, Badge, fmtMoney, fmtNumber, fmtDate, get } from './ui';

export function renderCell(col: Column, row: any) {
  const v = get(row, col.key);
  switch (col.fmt) {
    case 'money': return fmtMoney(v);
    case 'number': return fmtNumber(v);
    case 'date': return fmtDate(v);
    case 'status': return v ? <StatusBadge value={String(v)} /> : '—';
    case 'badge': return v ? <Badge value={String(v)} /> : '—';
    case 'bool': return v ? <span className="text-green-600">●</span> : <span className="text-slate-300">○</span>;
    default: return v ?? '—';
  }
}

export function DataTable({ columns, rows, onRowClick }: { columns: Column[]; rows: any[]; onRowClick?: (row: any) => void }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wide text-slate-400">
            {columns.map((c) => <th key={c.key} className="px-4 py-3 font-semibold whitespace-nowrap">{c.label}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.id ?? i}
              onClick={() => onRowClick?.(row)}
              className={`border-b border-slate-100 ${onRowClick ? 'cursor-pointer hover:bg-chili-50/40' : 'hover:bg-slate-50'}`}>
              {columns.map((c) => (
                <td key={c.key} className="px-4 py-3 text-slate-700 whitespace-nowrap">{renderCell(c, row)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
