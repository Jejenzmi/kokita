import { Router } from 'express';
import { prisma } from './prisma.js';
import { ok, created, HttpError } from './http.js';
import { audit } from './audit.js';
import { requirePermission, type AuthedRequest } from '../middleware/auth.js';

export interface CrudConfig {
  /** Prisma model accessor name, e.g. "product" */
  model: string;
  /** Permission prefix, e.g. "master.product" -> .view/.create/.update/.delete */
  perm: string;
  /** Fields used for ?search= (string contains, insensitive) */
  searchFields?: string[];
  /** Prisma include for list & detail */
  include?: Record<string, unknown>;
  /** Default ordering */
  orderBy?: Record<string, 'asc' | 'desc'>;
  /** Restrict columns clients may filter on via querystring */
  filterFields?: string[];
  /** Hook to transform body before create/update */
  beforeWrite?: (body: any, req: AuthedRequest, mode: 'create' | 'update') => Promise<any> | any;
  /** Disable specific verbs */
  disable?: Array<'list' | 'get' | 'create' | 'update' | 'delete'>;
}

function db(model: string): any {
  const client = prisma as any;
  if (!client[model]) throw new HttpError(500, `Model tidak dikenal: ${model}`);
  return client[model];
}

export function crudRouter(cfg: CrudConfig): Router {
  const r = Router();
  const disabled = new Set(cfg.disable ?? []);
  const include = cfg.include;
  const orderBy = cfg.orderBy ?? { createdAt: 'desc' as const };

  if (!disabled.has('list')) {
    r.get('/', requirePermission(`${cfg.perm}.view`), async (req: AuthedRequest, res) => {
      const { search, take = '100', skip = '0', ...rest } = req.query as Record<string, string>;
      const where: any = {};
      if (search && cfg.searchFields?.length) {
        where.OR = cfg.searchFields.map((f) => ({ [f]: { contains: search, mode: 'insensitive' } }));
      }
      for (const f of cfg.filterFields ?? []) {
        if (rest[f] !== undefined) where[f] = rest[f];
      }
      let safeOrderBy: any = orderBy;
      try {
        const [rows, total] = await Promise.all([
          db(cfg.model).findMany({ where, include, orderBy: safeOrderBy, take: Number(take), skip: Number(skip) }),
          db(cfg.model).count({ where }),
        ]);
        res.json({ data: rows, total });
      } catch {
        // model has no createdAt — fall back to id ordering
        const [rows, total] = await Promise.all([
          db(cfg.model).findMany({ where, include, take: Number(take), skip: Number(skip) }),
          db(cfg.model).count({ where }),
        ]);
        res.json({ data: rows, total });
      }
    });
  }

  if (!disabled.has('get')) {
    r.get('/:id', requirePermission(`${cfg.perm}.view`), async (req, res) => {
      const row = await db(cfg.model).findUnique({ where: { id: req.params.id }, include });
      if (!row) throw new HttpError(404, 'Data tidak ditemukan');
      ok(res, row);
    });
  }

  if (!disabled.has('create')) {
    r.post('/', requirePermission(`${cfg.perm}.create`), async (req: AuthedRequest, res) => {
      let data = req.body;
      if (cfg.beforeWrite) data = await cfg.beforeWrite(data, req, 'create');
      const row = await db(cfg.model).create({ data, include });
      await audit(req, 'CREATE', cfg.model, row.id, data);
      created(res, row);
    });
  }

  if (!disabled.has('update')) {
    r.put('/:id', requirePermission(`${cfg.perm}.update`), async (req: AuthedRequest, res) => {
      let data = req.body;
      if (cfg.beforeWrite) data = await cfg.beforeWrite(data, req, 'update');
      delete data.id;
      const row = await db(cfg.model).update({ where: { id: req.params.id }, data, include });
      await audit(req, 'UPDATE', cfg.model, row.id, data);
      ok(res, row);
    });
  }

  if (!disabled.has('delete')) {
    r.delete('/:id', requirePermission(`${cfg.perm}.delete`), async (req: AuthedRequest, res) => {
      await db(cfg.model).delete({ where: { id: req.params.id } });
      await audit(req, 'DELETE', cfg.model, req.params.id);
      ok(res, { id: req.params.id });
    });
  }

  return r;
}
