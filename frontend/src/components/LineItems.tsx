import { fmtMoney } from './ui';

export interface Line { productId: string; qty: number; price?: number; scrapRate?: number }

export function LineItems({ products, lines, setLines, showPrice = true, showScrap = false, autoPrice = false }: {
  products: any[];
  lines: Line[];
  setLines: (l: Line[]) => void;
  showPrice?: boolean;
  showScrap?: boolean;
  autoPrice?: boolean;
}) {
  const cls = 'rounded-lg border border-slate-200 px-2 py-1.5 text-sm outline-none focus:border-chili-400';
  const set = (i: number, patch: Partial<Line>) => setLines(lines.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const pick = (i: number, pid: string) => {
    const p = products.find((x) => x.id === pid);
    set(i, { productId: pid, price: autoPrice && p ? Number(p.sellingPrice) : lines[i].price });
  };
  const subtotal = lines.reduce((t, l) => t + l.qty * (l.price ?? 0), 0);

  return (
    <div>
      <div className="mb-1 text-sm font-medium text-slate-600">Item</div>
      {lines.map((l, i) => (
        <div key={i} className="mb-2 flex flex-wrap items-center gap-2 rounded-xl border border-slate-100 bg-slate-50/60 p-2 sm:border-0 sm:bg-transparent sm:p-0">
          <select className={`min-w-[150px] flex-1 basis-[150px] ${cls}`} value={l.productId} onChange={(e) => pick(i, e.target.value)}>
            <option value="">— pilih —</option>
            {products.map((p) => <option key={p.id} value={p.id}>{p.name}{p.uom ? ` (${p.uom.code})` : ''}</option>)}
          </select>
          <input type="number" step="any" placeholder="Qty" className={`w-20 flex-1 basis-16 sm:flex-none ${cls}`} value={l.qty} onChange={(e) => set(i, { qty: Number(e.target.value) })} />
          {showScrap && <input type="number" step="any" placeholder="Scrap%" className={`w-20 flex-1 basis-16 sm:flex-none ${cls}`} value={l.scrapRate ?? 0} onChange={(e) => set(i, { scrapRate: Number(e.target.value) })} />}
          {showPrice && <input type="number" step="any" placeholder="Harga" className={`w-28 flex-1 basis-24 sm:flex-none ${cls}`} value={l.price ?? 0} onChange={(e) => set(i, { price: Number(e.target.value) })} />}
          <button className="shrink-0 px-2 text-slate-400 hover:text-red-500" onClick={() => setLines(lines.filter((_, j) => j !== i))}>✕</button>
        </div>
      ))}
      <div className="flex items-center justify-between">
        <button className="text-sm font-medium text-chili-600" onClick={() => setLines([...lines, { productId: '', qty: 1, price: 0, scrapRate: 0 }])}>+ Tambah item</button>
        {showPrice && <span className="text-sm text-slate-500">Subtotal: <b>{fmtMoney(subtotal)}</b></span>}
      </div>
    </div>
  );
}
