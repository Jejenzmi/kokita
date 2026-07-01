import 'express-async-errors';
import express from 'express';
import cors from 'cors';
import { config } from './config/index.js';
import { api } from './routes.js';
import { errorHandler } from './middleware/error.js';

export function createApp() {
  const app = express();
  app.use(cors({ origin: config.corsOrigin, credentials: true }));
  app.use(express.json({ limit: '5mb' }));

  app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'erp-kokita', time: new Date().toISOString() }));
  app.use('/api', api);

  app.use(errorHandler);
  return app;
}
