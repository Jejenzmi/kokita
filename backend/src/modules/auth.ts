import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { prisma } from '../lib/prisma.js';
import { signAccess, signRefresh, verifyRefresh } from '../lib/jwt.js';
import { ok, HttpError } from '../lib/http.js';
import { audit } from '../lib/audit.js';
import { authenticate, type AuthedRequest } from '../middleware/auth.js';

export const authRouter = Router();

const loginSchema = z.object({ username: z.string(), password: z.string() });

authRouter.post('/login', async (req, res) => {
  const { username, password } = loginSchema.parse(req.body);
  const user = await prisma.user.findUnique({
    where: { username },
    include: { role: { include: { permissions: { include: { permission: true } } } }, department: true },
  });
  if (!user || !user.isActive) throw new HttpError(401, 'Username atau password salah');
  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) throw new HttpError(401, 'Username atau password salah');

  const payload = { sub: user.id, username: user.username, roleCode: user.role.code };
  await audit(req as AuthedRequest, 'LOGIN', 'user', user.id);

  ok(res, {
    accessToken: signAccess(payload),
    refreshToken: signRefresh(payload),
    user: publicUser(user),
  });
});

authRouter.post('/refresh', async (req, res) => {
  const token = z.object({ refreshToken: z.string() }).parse(req.body).refreshToken;
  try {
    const payload = verifyRefresh(token);
    const fresh = { sub: payload.sub, username: payload.username, roleCode: payload.roleCode };
    ok(res, { accessToken: signAccess(fresh), refreshToken: signRefresh(fresh) });
  } catch {
    throw new HttpError(401, 'Refresh token tidak valid');
  }
});

authRouter.get('/me', authenticate, async (req: AuthedRequest, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user!.sub },
    include: { role: { include: { permissions: { include: { permission: true } } } }, department: true },
  });
  if (!user) throw new HttpError(404, 'User tidak ditemukan');
  ok(res, publicUser(user));
});

function publicUser(user: any) {
  return {
    id: user.id,
    username: user.username,
    fullName: user.fullName,
    email: user.email,
    position: user.position,
    photoUrl: user.photoUrl,
    department: user.department?.name ?? null,
    role: { code: user.role.code, name: user.role.name, division: user.role.division },
    permissions:
      user.role.code === 'SUPER_ADMIN'
        ? ['*']
        : user.role.permissions.map((rp: any) => rp.permission.code),
  };
}
