// Flip for Business — Accept Payment (Bill) integration.
// Docs: https://docs.flip.id  ·  Create Bill: POST {base}/v2/pwf/bill
// Auth: HTTP Basic dengan secret_key sebagai username (password kosong).
//
// Env:
//   FLIP_SECRET_KEY   → secret key dari dashboard Flip Business (WAJIB untuk live)
//   FLIP_BASE         → https://bigflip.id/big_sandbox_api (sandbox, default) | https://bigflip.id/api (prod)
//   FLIP_VALIDATION_TOKEN → untuk verifikasi callback (opsional)

const BASE = process.env.FLIP_BASE ?? 'https://bigflip.id/big_sandbox_api';
const SECRET = process.env.FLIP_SECRET_KEY;

export const flipEnabled = () => !!SECRET;

function authHeader() {
  const token = Buffer.from(`${SECRET}:`).toString('base64');
  return `Basic ${token}`;
}

export interface FlipBill {
  billId: string;
  linkId: string;
  linkUrl: string;
  status: string;
  raw: any;
}

/** Buat bill pembayaran (payment link + VA/QRIS) untuk sebuah invoice. */
export async function createBill(opts: {
  title: string; amount: number; senderName?: string; senderEmail?: string; redirectUrl?: string;
}): Promise<FlipBill> {
  if (!SECRET) throw new Error('Kredensial Flip belum diset (FLIP_SECRET_KEY). Tambahkan di server untuk mengaktifkan pembayaran live.');

  const body = new URLSearchParams({
    title: opts.title,
    type: 'SINGLE',
    amount: String(Math.round(opts.amount)),
    step: '2', // halaman pembayaran Flip (payer memilih VA/QRIS/e-wallet di sana)
    redirect_url: opts.redirectUrl ?? 'https://kokita.zefin.id',
    sender_name: opts.senderName?.trim() || 'Pelanggan KOKITA',
    sender_email: opts.senderEmail?.trim() || 'noreply@kokita.zefin.id',
  });

  const res = await fetch(`${BASE}/v2/pwf/bill`, {
    method: 'POST',
    headers: { Authorization: authHeader(), 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });
  const data: any = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Flip error ${res.status}: ${data?.error?.message ?? data?.message ?? JSON.stringify(data).slice(0, 200)}`);

  // Flip mengembalikan link_url tanpa skema, mis. "flip.id/pwf/xxx". Cukup tambah https://.
  const lu: string = (data.link_url ?? data.payment_url ?? '').toString();
  const linkUrl = lu ? (lu.startsWith('http') ? lu : `https://${lu.replace(/^\/+/, '')}`) : '';

  return {
    billId: String(data.link_id ?? data.id ?? ''),
    linkId: String(data.link_id ?? ''),
    linkUrl,
    status: data.status ?? 'ACTIVE',
    raw: data,
  };
}
