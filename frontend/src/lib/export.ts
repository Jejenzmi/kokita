import type { Column } from './catalog';
import { get, fmtMoney, fmtDate } from '../components/ui';

/** Export rows to a CSV file (opens in Excel). */
export function exportCsv(filename: string, columns: Column[], rows: any[]) {
  const head = columns.map((c) => `"${c.label}"`).join(',');
  const body = rows.map((r) =>
    columns.map((c) => {
      let v = get(r, c.key);
      if (v == null) v = '';
      if (c.fmt === 'date' && v) v = new Date(v).toISOString().slice(0, 10);
      return `"${String(v).replace(/"/g, '""')}"`;
    }).join(','),
  );
  download(filename, [head, ...body].join('\n'), 'text/csv;charset=utf-8');
}

export function download(filename: string, content: string | Blob, type = 'text/plain') {
  const blob = content instanceof Blob ? content : new Blob(['﻿' + content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const money = (v: any) => fmtMoney(v);

/** Print an arbitrary financial statement (KOKITA letterhead + supplied inner HTML). */
export function printStatement(title: string, subtitle: string, innerHtml: string) {
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>${title}</title><style>
    *{font-family:'Helvetica Neue',Arial,sans-serif}
    body{margin:36px;color:#1f2937;font-size:13px}
    .head{text-align:center;border-bottom:3px solid #c81f06;padding-bottom:12px;margin-bottom:8px}
    .head .b{font-size:22px;font-weight:800;color:#c81f06}
    .head h1{font-size:16px;margin:8px 0 2px}
    .head .s{color:#6b7280;font-size:12px}
    table{width:100%;border-collapse:collapse;margin-top:10px}
    td{padding:5px 8px}
    .sec{background:#fff1f0;font-weight:700;color:#7a1408}
    .r{text-align:right}
    .tot{border-top:1px solid #d1d5db;font-weight:700}
    .grand{border-top:2px solid #c81f06;border-bottom:3px double #c81f06;font-weight:800;color:#111}
    .ind{padding-left:24px;color:#374151}
    @media print{body{margin:14mm}}
  </style></head><body>
    <div class="head"><div class="b">🌶️ KOKITA</div><h1>${title}</h1><div class="s">${subtitle}</div></div>
    ${innerHtml}
    <script>window.onload=()=>window.print()</script>
  </body></html>`;
  const w = window.open('', '_blank', 'width=820,height=1000');
  if (w) { w.document.write(html); w.document.close(); }
}

/** Open a print-friendly document window (user picks "Save as PDF"). */
export function printDocument(opts: {
  title: string; number: string; date?: string; partyLabel: string; partyName: string;
  lines: { name: string; qty: number; price: number }[];
  subtotal: number; tax?: number; total: number; footer?: string; extra?: string;
}) {
  const rowsHtml = opts.lines.map((l, i) => `
    <tr>
      <td>${i + 1}</td><td>${l.name}</td>
      <td class="r">${Number(l.qty).toLocaleString('id-ID')}</td>
      <td class="r">${money(l.price)}</td>
      <td class="r">${money(l.qty * l.price)}</td>
    </tr>`).join('');

  const html = `<!doctype html><html><head><meta charset="utf-8"><title>${opts.number}</title>
  <style>
    *{font-family:'Helvetica Neue',Arial,sans-serif;box-sizing:border-box}
    body{margin:40px;color:#1f2937}
    .head{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #c81f06;padding-bottom:16px}
    .brand{font-size:26px;font-weight:800;color:#c81f06}
    .brand small{display:block;font-size:11px;color:#6b7280;font-weight:400;letter-spacing:2px}
    .doc{ text-align:right }
    .doc h1{margin:0;font-size:20px;color:#111}
    .meta{margin:20px 0;font-size:13px;color:#374151}
    table{width:100%;border-collapse:collapse;margin-top:10px;font-size:13px}
    th{background:#fff1f0;color:#7a1408;text-align:left;padding:8px;border-bottom:2px solid #f0c5be}
    td{padding:8px;border-bottom:1px solid #eee}
    .r{text-align:right}
    .totals{margin-top:16px;margin-left:auto;width:280px;font-size:13px}
    .totals div{display:flex;justify-content:space-between;padding:4px 0}
    .totals .grand{border-top:2px solid #c81f06;font-weight:800;font-size:15px;color:#c81f06;margin-top:4px;padding-top:8px}
    .foot{margin-top:40px;font-size:11px;color:#9ca3af;border-top:1px solid #eee;padding-top:10px}
    @media print{body{margin:12mm}}
  </style></head><body>
    <div class="head">
      <div class="brand">🌶️ KOKITA<small>SAMBAL · BUMBU · SAUS</small></div>
      <div class="doc"><h1>${opts.title}</h1><div style="font-size:13px;color:#6b7280">${opts.number}</div></div>
    </div>
    <div class="meta">
      <b>${opts.partyLabel}:</b> ${opts.partyName}<br>
      <b>Tanggal:</b> ${opts.date ? fmtDate(opts.date) : fmtDate(new Date().toISOString())}
      ${opts.extra ?? ''}
    </div>
    <table><thead><tr><th>#</th><th>Item</th><th class="r">Qty</th><th class="r">Harga</th><th class="r">Jumlah</th></tr></thead>
    <tbody>${rowsHtml}</tbody></table>
    <div class="totals">
      <div><span>Subtotal</span><span>${money(opts.subtotal)}</span></div>
      ${opts.tax != null ? `<div><span>PPN</span><span>${money(opts.tax)}</span></div>` : ''}
      <div class="grand"><span>TOTAL</span><span>${money(opts.total)}</span></div>
    </div>
    <div class="foot">${opts.footer ?? 'Dokumen ini dihasilkan otomatis oleh ERP KOKITA.'}</div>
    <script>window.onload=()=>{window.print()}</script>
  </body></html>`;

  const w = window.open('', '_blank', 'width=800,height=900');
  if (w) { w.document.write(html); w.document.close(); }
}
