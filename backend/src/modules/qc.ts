import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { ok, created, HttpError } from '../lib/http.js';
import { audit } from '../lib/audit.js';
import { nextNumber } from '../lib/sequence.js';
import { requirePermission, type AuthedRequest } from '../middleware/auth.js';

export const qcRouter = Router();

/** Batches awaiting QC clearance (quarantined stock). */
qcRouter.get('/quarantine', requirePermission('qc.test.view'), async (_req, res) => {
  const items = await prisma.stockItem.findMany({
    where: { qcStatus: 'QUARANTINE', qty: { gt: 0 } },
    include: { product: true, warehouse: true },
    orderBy: { receivedAt: 'asc' },
  });
  ok(res, items);
});

/** Record a lab test and set the verdict; PASSED releases the batch for use/sale. */
qcRouter.post('/tests', requirePermission('qc.test.create'), async (req: AuthedRequest, res) => {
  const { stockItemId, testType, ph, viscosity, verdict, result } = req.body;
  const number = await nextNumber('QC');
  const test = await prisma.qcTest.create({
    data: { number, stockItemId, testType, ph, viscosity, result, verdict: verdict ?? 'PENDING', inspector: req.user?.username },
  });
  if (stockItemId && (verdict === 'PASSED' || verdict === 'REJECTED')) {
    await prisma.stockItem.update({ where: { id: stockItemId }, data: { qcStatus: verdict } });
  }
  await audit(req, 'CREATE', 'qcTest', test.id, { verdict });
  created(res, test);
});

/** QA release / reject a quarantined batch directly. */
qcRouter.post('/release/:stockItemId', requirePermission('qc.release'), async (req: AuthedRequest, res) => {
  const verdict = req.body.verdict === 'REJECTED' ? 'REJECTED' : 'PASSED';
  const item = await prisma.stockItem.update({ where: { id: req.params.stockItemId }, data: { qcStatus: verdict } });
  await audit(req, 'QC_RELEASE', 'stockItem', item.id, { verdict });
  ok(res, item);
});
