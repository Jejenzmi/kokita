import type { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { HttpError } from '../lib/http.js';

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof HttpError) {
    return res.status(err.status).json({ error: err.message });
  }
  if (err instanceof ZodError) {
    return res.status(422).json({ error: 'Validasi gagal', details: err.flatten() });
  }
  const msg = err instanceof Error ? err.message : 'Internal server error';
  if (process.env.NODE_ENV !== 'production') console.error(err);
  res.status(500).json({ error: msg });
}
