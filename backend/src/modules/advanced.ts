import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { ok, created, HttpError } from '../lib/http.js';
import { audit } from '../lib/audit.js';
import { nextNumber } from '../lib/sequence.js';
import { requirePermission, type AuthedRequest } from '../middleware/auth.js';
import { traceBatch } from '../services/recall.js';
import { estimateFormulationHpp } from '../services/production.js';

export const advancedRouter = Router();

// ── R&D / PLM ──
advancedRouter.get('/rnd/formulations/:id/hpp', requirePermission('rnd.formula.view'), async (req, res) => {
  ok(res, await estimateFormulationHpp(req.params.id));
});

/** Promote an approved sandbox formulation into an active production BOM. */
advancedRouter.post('/rnd/formulations/:id/promote', requirePermission('rnd.formula.approve'), async (req: AuthedRequest, res) => {
  const f = await prisma.formulation.findUnique({ where: { id: req.params.id }, include: { lines: true } });
  if (!f) throw new HttpError(404, 'Formulasi tidak ditemukan');
  const { productId } = req.body;
  if (!productId) throw new HttpError(422, 'productId (barang jadi tujuan) wajib');
  const bom = await prisma.bom.create({
    data: {
      code: `BOM-${f.code}`, productId, version: f.version, outputQty: f.targetYield,
      note: `Dipromosikan dari formulasi R&D ${f.code}`,
      lines: { create: f.lines.map((l) => ({ productId: l.productId, qty: l.qty })) },
    },
  });
  await prisma.formulation.update({ where: { id: f.id }, data: { status: 'RELEASED' } });
  await audit(req, 'PROMOTE', 'formulation', f.id, { bomId: bom.id });
  created(res, bom);
});

// ── Recall & Traceability ──
advancedRouter.get('/recall/trace/:batchNo', requirePermission('recall.trace', 'qc.test.view'), async (req, res) => {
  ok(res, await traceBatch(req.params.batchNo));
});

advancedRouter.post('/recall/mock', requirePermission('recall.trigger'), async (req: AuthedRequest, res) => {
  const { batchNo, reason } = req.body;
  if (!batchNo) throw new HttpError(422, 'batchNo wajib');
  const trace = await traceBatch(batchNo);
  const number = await nextNumber('RCL');
  const event = await prisma.recallEvent.create({
    data: { number, batchNo, reason: reason ?? 'Mock recall simulation', isMock: true, status: 'TRACING', affectedQty: trace.summary.distributedQty },
  });
  await audit(req, 'MOCK_RECALL', 'recallEvent', event.id, { batchNo });
  created(res, { event, trace });
});

// ── DMS compliance expiry check ──
advancedRouter.get('/compliance/expiring', requirePermission('dms.doc.view'), async (_req, res) => {
  const soon = new Date(Date.now() + 90 * 86400000);
  const docs = await prisma.complianceDoc.findMany({ orderBy: { expiresAt: 'asc' } });
  const flagged = docs.map((d) => {
    let status = d.status;
    if (d.expiresAt) {
      if (d.expiresAt < new Date()) status = 'EXPIRED';
      else if (d.expiresAt < soon) status = 'EXPIRING';
      else status = 'VALID';
    }
    return { ...d, status };
  });
  ok(res, flagged);
});
