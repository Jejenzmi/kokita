import { Router } from 'express';
import express from 'express';
import { handleFlipCallback } from '../services/payment.js';

export const flipWebhookRouter = Router();

// Flip mengirim callback x-www-form-urlencoded (field: data, token).
flipWebhookRouter.use(express.urlencoded({ extended: true }));

const VALIDATION_TOKEN = process.env.FLIP_VALIDATION_TOKEN ?? '';

/**
 * Webhook konfirmasi pembayaran Flip.
 * Callback level-akun mengarah ke gokar; gokar MENERUSKAN payload yang tak cocok
 * dengan top-up-nya ke sini. Verifikasi token = validation token akun Flip.
 */
flipWebhookRouter.post('/callback', async (req, res) => {
  const token = String(req.body.token ?? '');
  if (VALIDATION_TOKEN && token !== VALIDATION_TOKEN) {
    return res.status(401).json({ error: 'Invalid token' });
  }
  let data: any;
  try { data = JSON.parse(String(req.body.data ?? '{}')); } catch { return res.status(400).json({ error: 'Bad data' }); }
  try {
    const result = await handleFlipCallback({ ...data, amount: Number(data.amount) });
    res.json({ ok: true, ...result });
  } catch (e) {
    // Selalu 200-kan agar Flip/gokar tidak retry-storm; log untuk investigasi.
    console.error('Flip callback error:', e);
    res.json({ ok: true, error: 'processing_failed' });
  }
});

/** ACK inquiry callback (agar konfigurasi Flip valid). */
flipWebhookRouter.post('/inquiry-callback', (_req, res) => res.json({ ok: true }));
