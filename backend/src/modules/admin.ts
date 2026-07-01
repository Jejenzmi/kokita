import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { prisma } from '../lib/prisma.js';
import { ok, created, HttpError } from '../lib/http.js';
import { audit } from '../lib/audit.js';
import { requirePermission, type AuthedRequest } from '../middleware/auth.js';

export const adminRouter = Router();

// ── Users ──
adminRouter.get('/users', requirePermission('admin.user.view'), async (_req, res) => {
  const users = await prisma.user.findMany({
    include: { role: true, department: true },
    orderBy: { createdAt: 'desc' },
  });
  ok(res, users.map(({ passwordHash, ...u }) => u));
});

adminRouter.post('/users', requirePermission('admin.user.create'), async (req: AuthedRequest, res) => {
  const { username, password, fullName, email, position, roleId, departmentId } = req.body;
  if (!username || !password || !roleId) throw new HttpError(422, 'username, password, roleId wajib diisi');
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { username, passwordHash, fullName: fullName ?? username, email, position, roleId, departmentId },
    include: { role: true },
  });
  await audit(req, 'CREATE', 'user', user.id);
  const { passwordHash: _, ...safe } = user;
  created(res, safe);
});

adminRouter.put('/users/:id', requirePermission('admin.user.update'), async (req: AuthedRequest, res) => {
  const { password, fullName, email, position, roleId, departmentId, isActive } = req.body;
  const data: any = { fullName, email, position, roleId, departmentId, isActive };
  if (password) data.passwordHash = await bcrypt.hash(password, 10);
  Object.keys(data).forEach((k) => data[k] === undefined && delete data[k]);
  const user = await prisma.user.update({ where: { id: req.params.id }, data, include: { role: true } });
  await audit(req, 'UPDATE', 'user', user.id);
  const { passwordHash: _, ...safe } = user;
  ok(res, safe);
});

// ── Roles + permission matrix ──
adminRouter.get('/roles', requirePermission('admin.role.view'), async (_req, res) => {
  const roles = await prisma.role.findMany({
    include: { permissions: { select: { permissionId: true } }, _count: { select: { users: true } } },
    orderBy: { division: 'asc' },
  });
  ok(res, roles.map((r) => ({ ...r, permissionIds: r.permissions.map((p) => p.permissionId) })));
});

adminRouter.get('/permissions', requirePermission('admin.role.view'), async (_req, res) => {
  const perms = await prisma.permission.findMany({ orderBy: [{ module: 'asc' }, { code: 'asc' }] });
  ok(res, perms);
});

/** Replace a role's permission set — the heart of the permissions matrix. */
adminRouter.put('/roles/:id/permissions', requirePermission('admin.role.update'), async (req: AuthedRequest, res) => {
  const role = await prisma.role.findUnique({ where: { id: req.params.id } });
  if (!role) throw new HttpError(404, 'Role tidak ditemukan');
  if (role.code === 'SUPER_ADMIN') throw new HttpError(400, 'SUPER_ADMIN selalu memiliki semua izin');
  const permissionIds: string[] = req.body.permissionIds ?? [];
  await prisma.$transaction([
    prisma.rolePermission.deleteMany({ where: { roleId: role.id } }),
    prisma.rolePermission.createMany({
      data: permissionIds.map((permissionId) => ({ roleId: role.id, permissionId })),
      skipDuplicates: true,
    }),
  ]);
  await audit(req, 'UPDATE', 'role.permissions', role.id, { count: permissionIds.length });
  ok(res, { roleId: role.id, count: permissionIds.length });
});

adminRouter.post('/roles', requirePermission('admin.role.create'), async (req: AuthedRequest, res) => {
  const { code, name, division, description } = req.body;
  const role = await prisma.role.create({ data: { code, name, division, description } });
  await audit(req, 'CREATE', 'role', role.id);
  created(res, role);
});

// ── Audit log viewer ──
adminRouter.get('/audit', requirePermission('admin.audit.view'), async (req, res) => {
  const logs = await prisma.auditLog.findMany({
    include: { user: { select: { username: true, fullName: true } } },
    orderBy: { createdAt: 'desc' },
    take: Number((req.query.take as string) ?? 200),
  });
  ok(res, logs);
});
