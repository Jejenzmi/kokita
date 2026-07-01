import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api, apiError } from '../lib/api';
import { Card, Button, Modal, Spinner } from '../components/ui';
import { Header } from './ResourcePage';
import { ALL_ITEMS } from '../lib/catalog';
import { useAuth } from '../store/auth';

export default function Users() {
  const item = ALL_ITEMS.find((i) => i.path === '/users')!;
  const qc = useQueryClient();
  const can = useAuth((s) => s.can);
  const [modal, setModal] = useState<{ row?: any } | null>(null);

  const { data, isLoading } = useQuery({ queryKey: ['users'], queryFn: async () => (await api.get('/admin/users')).data.data as any[] });

  return (
    <div className="animate-fadeup">
      <Header item={item} subtitle="Kelola akun & penetapan role (Segregation of Duties)" />
      <Card className="overflow-hidden">
        <div className="flex items-center gap-3 border-b border-slate-100 p-4">
          <span className="text-sm text-slate-400">{data?.length ?? 0} pengguna</span>
          {can('admin.user.create') && <Button className="ml-auto" onClick={() => setModal({})}>+ Pengguna</Button>}
        </div>
        {isLoading ? <Spinner /> : (
          <table className="w-full text-sm">
            <thead><tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-400">
              <th className="px-4 py-3">Username</th><th className="px-4 py-3">Nama</th><th className="px-4 py-3">Role</th><th className="px-4 py-3">Jabatan</th><th className="px-4 py-3">Status</th>
            </tr></thead>
            <tbody>
              {(data ?? []).map((u) => (
                <tr key={u.id} className={`border-b border-slate-100 ${can('admin.user.update') ? 'cursor-pointer hover:bg-chili-50/40' : ''}`} onClick={() => can('admin.user.update') && setModal({ row: u })}>
                  <td className="px-4 py-3 font-medium text-slate-700">{u.username}</td>
                  <td className="px-4 py-3">{u.fullName}</td>
                  <td className="px-4 py-3"><span className="rounded-md bg-chili-50 px-2 py-0.5 text-xs font-medium text-chili-700">{u.role?.name}</span></td>
                  <td className="px-4 py-3 text-slate-500">{u.position ?? '—'}</td>
                  <td className="px-4 py-3">{u.isActive ? <span className="text-green-600">● Aktif</span> : <span className="text-slate-400">○ Nonaktif</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
      {modal && <UserModal row={modal.row} onClose={() => setModal(null)} onSaved={() => { setModal(null); qc.invalidateQueries({ queryKey: ['users'] }); }} />}
    </div>
  );
}

function UserModal({ row, onClose, onSaved }: { row?: any; onClose: () => void; onSaved: () => void }) {
  const edit = !!row;
  const { data: roles } = useQuery({ queryKey: ['rolesU'], queryFn: async () => (await api.get('/admin/roles')).data.data });
  const [form, setForm] = useState({ username: row?.username ?? '', fullName: row?.fullName ?? '', email: row?.email ?? '', position: row?.position ?? '', roleId: row?.roleId ?? '', password: '', isActive: row?.isActive ?? true });
  const [err, setErr] = useState('');
  const save = useMutation({
    mutationFn: async () => {
      const body: any = { ...form };
      if (edit && !body.password) delete body.password;
      if (edit) await api.put(`/admin/users/${row.id}`, body);
      else await api.post('/admin/users', body);
    },
    onSuccess: onSaved, onError: (e) => setErr(apiError(e)),
  });
  const cls = 'w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-chili-400';
  return (
    <Modal open onClose={onClose} icon="👤" title={edit ? 'Edit Pengguna' : 'Tambah Pengguna'}>
      <div className="space-y-3">
        <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Username *</span><input className={cls} value={form.username} disabled={edit} onChange={(e) => setForm({ ...form, username: e.target.value })} /></label>
        <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Nama Lengkap</span><input className={cls} value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} /></label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Email</span><input className={cls} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
          <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Jabatan</span><input className={cls} value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} /></label>
        </div>
        <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Role *</span>
          <select className={cls} value={form.roleId} onChange={(e) => setForm({ ...form, roleId: e.target.value })}>
            <option value="">— pilih role —</option>{(roles ?? []).map((r: any) => <option key={r.id} value={r.id}>{r.name} ({r.division})</option>)}
          </select></label>
        <label className="block"><span className="mb-1 block text-sm font-medium text-slate-600">Password {edit && <span className="text-xs text-slate-400">(kosongkan jika tak diubah)</span>}</span><input type="password" className={cls} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
        {edit && <label className="flex items-center gap-2 text-sm text-slate-600"><input type="checkbox" className="h-4 w-4 accent-chili-600" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} /> Akun aktif</label>}
        {err && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{err}</p>}
        <div className="flex justify-end gap-2 pt-1"><Button variant="ghost" onClick={onClose}>Batal</Button><Button onClick={() => { setErr(''); save.mutate(); }} disabled={save.isPending}>Simpan</Button></div>
      </div>
    </Modal>
  );
}
