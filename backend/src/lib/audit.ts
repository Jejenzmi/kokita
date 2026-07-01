import { prisma } from './prisma.js';
import type { AuthedRequest } from '../middleware/auth.js';

export async function audit(
  req: AuthedRequest,
  action: string,
  entity: string,
  entityId?: string,
  meta?: unknown,
) {
  try {
    await prisma.auditLog.create({
      data: {
        userId: req.user?.sub,
        action,
        entity,
        entityId,
        meta: meta as any,
        ip: req.ip,
      },
    });
  } catch {
    // auditing must never break the request
  }
}
