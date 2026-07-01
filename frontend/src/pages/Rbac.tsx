import { useState, useMemo, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api, apiError } from '../lib/api';
import { Card, Button, Spinner } from '../components/ui';
import { Header } from './ResourcePage';
import { ALL_ITEMS } from '../lib/catalog';
import { useAuth } from '../store/auth';

export default function Rbac() {
  const item = ALL_ITEMS.find((i) => i.path === '/rbac')!;
  const qc = useQueryClient();
  const can = useAuth((s) => s.can);
  const canEdit = can('admin.role.update');
  const [roleId, setRoleId] = useState<string>('');
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [msg, setMsg] = useState('');

  const roles = useQuery({ queryKey: ['roles'], queryFn: async () => (await api.get('/admin/roles')).data.data as any[] });
  const perms = useQuery({ queryKey: ['perms'], queryFn: async () => (await api.get('/admin/permissions')).data.data as any[] });

  const role = (roles.data ?? []).find((r) => r.id === roleId);
  useEffect(() => {
    if (!roleId && roles.data?.length) setRoleId(roles.data[0].id);
  }, [roles.data, roleId]);
  useEffect(() => {
    if (role) setSelected(new Set(role.permissionIds));
  }, [roleId, roles.data]);

  const grouped = useMemo(() => {
    const g: Record<string, any[]> = {};
    for (const p of perms.data ?? []) (g[p.module] ??= []).push(p);
    return g;
  }, [perms.data]);

  const save = useMutation({
    mutationFn: async () => (await api.put(`/admin/roles/${roleId}/permissions`, { permissionIds: [...selected] })).data,
    onSuccess: () => { setMsg('✅ Matriks izin disimpan.'); qc.invalidateQueries({ queryKey: ['roles'] }); },
    onError: (e) => setMsg(apiError(e)),
  });

  const toggle = (code: string) => setSelected((s) => { const n = new Set(s); n.has(code) ? n.delete(code) : n.add(code); return n; });
  const isSuper = role?.code === 'SUPER_ADMIN';

  if (roles.isLoading || perms.isLoading) return <Spinner />;

  return (
    <div className="animate-fadeup">
      <Header item={item} subtitle="Segregation of Duties — 20 role × 148 izin granular" />
      <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
        {/* Roles list */}
        <Card className="h-fit overflow-hidden">
          <div className="border-b border-slate-100 px-4 py-3 text-sm font-bold text-slate-700">Daftar Role</div>
          <div className="max-h-[70vh] overflow-y-auto">
            {(roles.data ?? []).map((r) => (
              <button key={r.id} onClick={() => setRoleId(r.id)}
                className={`block w-full border-b border-slate-50 px-4 py-2.5 text-left text-sm ${roleId === r.id ? 'bg-chili-50' : 'hover:bg-slate-50'}`}>
                <div className="font-semibold text-slate-700">{r.name}</div>
                <div className="text-xs text-slate-400">{r.division} · {r._count.users} user · {r.permissionIds.length} izin</div>
              </button>
            ))}
          </div>
        </Card>

        {/* Permission matrix */}
        <Card className="overflow-hidden">
          <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3">
            <div className="font-bold text-slate-700">{role?.name}</div>
            <div className="ml-auto flex items-center gap-2">
              {msg && <span className="text-xs text-chili-600">{msg}</span>}
              {canEdit && !isSuper && <Button onClick={() => { setMsg(''); save.mutate(); }} disabled={save.isPending}>Simpan</Button>}
            </div>
          </div>
          {isSuper ? (
            <div className="p-10 text-center text-slate-500">🔓 SUPER_ADMIN secara permanen memiliki <b>semua</b> izin (bypass).</div>
          ) : (
            <div className="max-h-[68vh] overflow-y-auto p-4">
              {Object.entries(grouped).map(([mod, ps]) => (
                <div key={mod} className="mb-5">
                  <div className="mb-2 flex items-center gap-2">
                    <h4 className="text-sm font-bold text-slate-700">{mod}</h4>
                    {canEdit && <button className="text-xs text-chili-600" onClick={() => setSelected((s) => { const n = new Set(s); const allOn = ps.every((p) => n.has(p.code)); ps.forEach((p) => allOn ? n.delete(p.code) : n.add(p.code)); return n; })}>toggle semua</button>}
                  </div>
                  <div className="grid grid-cols-2 gap-2 lg:grid-cols-3">
                    {ps.map((p) => (
                      <label key={p.id} className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs ${selected.has(p.code) ? 'border-chili-300 bg-chili-50' : 'border-slate-200'} ${canEdit ? 'cursor-pointer' : 'opacity-80'}`}>
                        <input type="checkbox" className="accent-chili-600" disabled={!canEdit} checked={selected.has(p.code)} onChange={() => toggle(p.code)} />
                        <span className="font-mono text-slate-600">{p.code.split('.').slice(-1)[0]}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
