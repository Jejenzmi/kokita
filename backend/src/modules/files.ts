import { Router } from 'express';
import multer from 'multer';
import jwt from 'jsonwebtoken';
import { ok, HttpError } from '../lib/http.js';
import { config } from '../config/index.js';
import { authenticate, type AuthedRequest } from '../middleware/auth.js';
import { uploadFile, streamObject, storageEnabled } from '../services/storage.js';

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 15 * 1024 * 1024 } });

// ── Public router: token-authenticated download (mounted BEFORE global auth) ──
export const publicFilesRouter = Router();
publicFilesRouter.get('/get', async (req, res) => {
  const token = req.query.token as string;
  if (!token) throw new HttpError(401, 'Token file wajib');
  let payload: any;
  try { payload = jwt.verify(token, config.jwt.accessSecret); } catch { throw new HttpError(401, 'Token file tidak valid'); }
  const stream = await streamObject(payload.obj);
  if (payload.ct) res.setHeader('Content-Type', payload.ct);
  res.setHeader('Content-Disposition', `inline; filename="${payload.name ?? 'file'}"`);
  stream.pipe(res);
});

// ── Authenticated router: upload + status ──
export const filesRouter = Router();

filesRouter.get('/status', (_req, res) => ok(res, { enabled: storageEnabled() }));

/** Upload a document (sertifikat Halal/BPOM, dll). Returns a backend-proxied URL. */
filesRouter.post('/upload', authenticate, upload.single('file'), async (req: AuthedRequest, res) => {
  const f = req.file;
  if (!f) throw new HttpError(422, 'File tidak ditemukan');
  const safe = f.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
  const objectName = `${req.user?.sub ?? 'anon'}/${Date.now()}-${safe}`;
  await uploadFile(objectName, f.buffer, f.mimetype);
  const token = jwt.sign({ obj: objectName, ct: f.mimetype, name: f.originalname }, config.jwt.accessSecret, { expiresIn: '30d' });
  ok(res, { objectName, url: `/api/files/get?token=${token}`, name: f.originalname });
});
