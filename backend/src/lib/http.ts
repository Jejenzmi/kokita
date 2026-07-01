import type { Response } from 'express';

export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function ok(res: Response, data: unknown) {
  res.json({ data });
}

export function created(res: Response, data: unknown) {
  res.status(201).json({ data });
}
