import type { Request, Response, NextFunction } from 'express';
import { verifyAccess, type TokenPayload } from '../lib/jwt.js';
import { HttpError } from '../lib/http.js';
import { prisma } from '../lib/prisma.js';

export interface AuthedRequest extends Request {
  user?: TokenPayload;
  permissions?: Set<string>;
}

/** Validate the bearer token and attach the user + resolved permission set. */
export async function authenticate(req: AuthedRequest, _res: Response, next: NextFunction) {
  try {
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) throw new HttpError(401, 'Token tidak ditemukan');
    const payload = verifyAccess(header.slice(7));
    req.user = payload;

    const role = await prisma.role.findUnique({
      where: { code: payload.roleCode },
      include: { permissions: { include: { permission: true } } },
    });
    req.permissions = new Set(role?.permissions.map((rp) => rp.permission.code) ?? []);
    next();
  } catch (err) {
    if (err instanceof HttpError) return next(err);
    next(new HttpError(401, 'Token tidak valid atau kedaluwarsa'));
  }
}

/** SUPER_ADMIN bypasses all permission checks. */
export function hasPermission(req: AuthedRequest, code: string): boolean {
  if (req.user?.roleCode === 'SUPER_ADMIN') return true;
  return req.permissions?.has(code) ?? false;
}

/** Guard a route by one or more permission codes (any-of). */
export function requirePermission(...codes: string[]) {
  return (req: AuthedRequest, _res: Response, next: NextFunction) => {
    if (req.user?.roleCode === 'SUPER_ADMIN') return next();
    const allowed = codes.some((c) => req.permissions?.has(c));
    if (!allowed) return next(new HttpError(403, `Akses ditolak — butuh izin: ${codes.join(' / ')}`));
    next();
  };
}
