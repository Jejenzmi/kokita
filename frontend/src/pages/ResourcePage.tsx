import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api, apiError } from '../lib/api';
import { useAuth } from '../store/auth';
import type { NavItem, Field } from '../lib/catalog';
import { DataTable } from '../components/DataTable';
import { Card, Button, Modal, ConfirmDialog, Spinner, EmptyState, get } from '../components/ui';
import { exportCsv } from '../lib/export';

const PAGE_SIZE = 25;

export default function ResourcePage({ item }: { item: NavItem }) {
  const res = item.resource!;
  const qc = useQueryClient();
  const can = useAuth((s) => s.can);
  const permPrefix = item.perm.replace('.view', '');
  const canCreate = !!res.fields && can(`${permPrefix}.create`);
  const canUpdate = !!res.fields && can(`${permPrefix}.update`);

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [modal, setModal] = useState<{ mode: 'create' | 'edit'; row?: any } | null>(null);
  const [detail, setDetail] = useState<any | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['res', res.endpoint, search, page],
    queryFn: async () => {
      const params: any = { take: PAGE_SIZE, skip: page * PAGE_SIZE };
      if (res.searchable && search) params.search = search;
      const r = await api.get(res.endpoint, { params });
      return { rows: r.data.data as any[], total: (r.data.total ?? r.data.data.length) as number };
    },
  });

  const rows = data?.rows ?? [];
  const total = data?.total ?? 0;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  async function doExport() {
    const r = await api.get(res.endpoint, { params: { take: 5000 } });
    exportCsv(`${item.label}.csv`, res.columns, r.data.data);
  }

  return (
    <div className="animate-fadeup">
      <Header item={item} count={total} />
      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 p-4">
          {res.searchable && (
            <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(0); }} placeholder="🔍 Cari…"
              className="w-64 rounded-xl border border-slate-200 px-4 py-2 text-sm outline-none focus:border-chili-400" />
          )}
          <div className="ml-auto flex gap-2">
            <Button variant="ghost" onClick={doExport}>⬇ Excel/CSV</Button>
            {canCreate && <Button onClick={() => setModal({ mode: 'create' })}>+ Tambah</Button>}
          </div>
        </div>
        {isLoading ? <Spinner /> : rows.length === 0 ? <EmptyState text="Belum ada data." /> : (
          <DataTable
            columns={res.columns}
            rows={rows}
            onRowClick={(row) => (canUpdate ? setModal({ mode: 'edit', row }) : setDetail(row))}
          />
        )}
        {total > PAGE_SIZE && (
          <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-sm text-slate-500">
            <span>Menampilkan {page * PAGE_SIZE + 1}–{Math.min((page + 1) * PAGE_SIZE, total)} dari {total}</span>
            <div className="flex items-center gap-2">
              <Button variant="ghost" onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0}>‹ Sebelumnya</Button>
              <span className="px-2">Hal {page + 1}/{pages}</span>
              <Button variant="ghost" onClick={() => setPage((p) => Math.min(pages - 1, p + 1))} disabled={page + 1 >= pages}>Berikutnya ›</Button>
            </div>
          </div>
        )}
      </Card>

      {modal && (
        <ResourceForm
          item={item}
          mode={modal.mode}
          row={modal.row}
          onClose={() => setModal(null)}
          onSaved={() => { setModal(null); qc.invalidateQueries({ queryKey: ['res', res.endpoint] }); }}
        />
      )}
      {detail && <DetailModal row={detail} item={item} onClose={() => setDetail(null)} />}
    </div>
  );
}

export function Header({ item, count, subtitle }: { item: NavItem; count?: number; subtitle?: string }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-chili-500 to-turmeric-500 text-2xl shadow-sm">{item.icon}</div>
      <div>
        <h1 className="text-xl font-bold text-slate-800">{item.label}</h1>
        <p className="text-sm text-slate-400">{subtitle ?? (count !== undefined ? `${count} data` : 'Modul ERP KOKITA')}</p>
      </div>
    </div>
  );
}

function ResourceForm({ item, mode, row, onClose, onSaved }: { item: NavItem; mode: 'create' | 'edit'; row?: any; onClose: () => void; onSaved: () => void }) {
  const res = item.resource!;
  const fields = res.fields ?? [];
  const can = useAuth((s) => s.can);
  const permPrefix = item.perm.replace('.view', '');
  const canDelete = mode === 'edit' && can(`${permPrefix}.delete`);
  const [err, setErr] = useState('');
  const [confirmDel, setConfirmDel] = useState(false);
  const [form, setForm] = useState<Record<string, any>>(() => {
    const init: Record<string, any> = {};
    for (const f of fields) {
      let v = row ? get(row, f.name) : undefined;
      if (f.type === 'date' && v) v = String(v).slice(0, 10);
      init[f.name] = v ?? (f.type === 'checkbox' ? false : '');
    }
    return init;
  });

  const save = useMutation({
    mutationFn: async () => {
      const payload: Record<string, any> = {};
      for (const f of fields) {
        let v = form[f.name];
        if (v === '' || v === undefined) continue;
        if (f.type === 'number') v = Number(v);
        payload[f.name] = v;
      }
      if (mode === 'create') await api.post(res.endpoint, payload);
      else await api.put(`${res.endpoint}/${row.id}`, payload);
    },
    onSuccess: onSaved,
    onError: (e) => setErr(apiError(e)),
  });
  const del = useMutation({
    mutationFn: async () => { await api.delete(`${res.endpoint}/${row.id}`); },
    onSuccess: onSaved,
    onError: (e) => { setConfirmDel(false); setErr(apiError(e)); },
  });

  return (
    <Modal open onClose={onClose} icon={item.icon}
      title={`${mode === 'create' ? 'Tambah' : 'Edit'} ${item.label}`}
      subtitle={mode === 'create' ? 'Lengkapi data berikut' : 'Perbarui data yang dipilih'}>
      <form onSubmit={(e) => { e.preventDefault(); setErr(''); save.mutate(); }} className="space-y-4">
        {fields.map((f) => <FieldInput key={f.name} field={f} value={form[f.name]} onChange={(v) => setForm((s) => ({ ...s, [f.name]: v }))} />)}
        {err && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{err}</p>}
        <div className="flex items-center gap-2 pt-2">
          {canDelete && <Button variant="danger" onClick={() => setConfirmDel(true)}>🗑 Hapus</Button>}
          <div className="ml-auto flex gap-2">
            <Button variant="ghost" onClick={onClose}>Batal</Button>
            <Button type="submit" disabled={save.isPending}>{save.isPending ? 'Menyimpan…' : 'Simpan'}</Button>
          </div>
        </div>
      </form>
      <ConfirmDialog
        open={confirmDel} onClose={() => setConfirmDel(false)} onConfirm={() => del.mutate()}
        tone="danger" icon="🗑" title={`Hapus ${item.label}?`}
        message="Data yang dihapus tidak dapat dikembalikan." confirmLabel="Ya, Hapus" loading={del.isPending}
      />
    </Modal>
  );
}

function FieldInput({ field, value, onChange }: { field: Field; value: any; onChange: (v: any) => void }) {
  const base = 'w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-chili-400';
  const { data: opts } = useQuery({
    queryKey: ['opts', field.optionsFrom?.endpoint],
    queryFn: async () => (await api.get(field.optionsFrom!.endpoint)).data.data as any[],
    enabled: !!field.optionsFrom,
  });

  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-slate-600">{field.label}{field.required && <span className="text-chili-500"> *</span>}</span>
      {field.type === 'file' ? (
        <FileField value={value} onChange={onChange} />
      ) : field.type === 'textarea' ? (
        <textarea className={base} rows={2} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
      ) : field.type === 'checkbox' ? (
        <input type="checkbox" className="h-5 w-5 accent-chili-600" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
      ) : field.type === 'select' ? (
        <select className={base} value={value ?? ''} onChange={(e) => onChange(e.target.value)}>
          <option value="">— pilih —</option>
          {(field.options ?? (opts ?? []).map((o) => ({ value: o.id, label: o[field.optionsFrom!.label] }))).map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      ) : (
        <input type={field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text'} step="any"
          className={base} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}

function FileField({ value, onChange }: { value: any; onChange: (v: any) => void }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  async function upload(file: File) {
    setBusy(true); setErr('');
    try {
      const fd = new FormData();
      fd.append('file', file);
      const r = await api.post('/files/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      onChange(r.data.data.url);
    } catch (e) { setErr(apiError(e)); } finally { setBusy(false); }
  }
  return (
    <div>
      <input type="file" className="text-sm" disabled={busy} onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
      {busy && <span className="ml-2 text-xs text-slate-400">mengunggah…</span>}
      {value && <a href={value} target="_blank" className="ml-2 text-xs text-chili-600 underline">lihat file</a>}
      {err && <p className="mt-1 text-xs text-red-600">{err}</p>}
    </div>
  );
}

function DetailModal({ row, item, onClose }: { row: any; item: NavItem; onClose: () => void }) {
  return (
    <Modal open onClose={onClose} title={`Detail ${item.label}`} wide>
      <div className="grid grid-cols-2 gap-3">
        {item.resource!.columns.map((c) => (
          <div key={c.key} className="rounded-xl bg-slate-50 px-3 py-2">
            <div className="text-xs text-slate-400">{c.label}</div>
            <div className="text-sm font-medium text-slate-700">{String(get(row, c.key) ?? '—')}</div>
          </div>
        ))}
      </div>
    </Modal>
  );
}
