import { prisma } from '../lib/prisma.js';
import { nextNumber } from '../lib/sequence.js';
import { postJournal } from './accounting.js';

/**
 * Record a payment against an invoice: create Payment, update paid amount/status,
 * and post the cash journal. Shared by manual entry and the Flip webhook.
 * Idempotent-ish: caller should ensure the invoice isn't already fully paid.
 */
export async function postPayment(opts: {
  invoiceId: string;
  amount: number;
  method?: string;
  reference?: string;
}) {
  const invoice = await prisma.invoice.findUnique({ where: { id: opts.invoiceId } });
  if (!invoice) throw new Error('Faktur tidak ditemukan');

  const method = opts.method ?? 'TRANSFER';
  const number = await nextNumber('PAY');
  const payment = await prisma.payment.create({
    data: { number, invoiceId: invoice.id, amount: opts.amount, method, reference: opts.reference },
  });

  const paid = Number(invoice.paidAmount) + opts.amount;
  const status = paid >= Number(invoice.total) ? 'PAID' : 'PARTIAL';
  await prisma.invoice.update({ where: { id: invoice.id }, data: { paidAmount: paid, status } });

  const cashAccount = method === 'CASH' ? '1-1010' : '1-1020';
  if (invoice.type === 'AR') {
    await postJournal({
      memo: `Penerimaan pembayaran ${number} (faktur ${invoice.number})`, refType: 'PAYMENT', refId: invoice.id,
      lines: [
        { accountCode: cashAccount, debit: opts.amount, memo: 'Kas/Bank' },
        { accountCode: '1-1100', credit: opts.amount, memo: 'Piutang Usaha' },
      ],
    });
  } else {
    await postJournal({
      memo: `Pembayaran hutang ${number} (faktur ${invoice.number})`, refType: 'PAYMENT', refId: invoice.id,
      lines: [
        { accountCode: '2-1000', debit: opts.amount, memo: 'Hutang Usaha' },
        { accountCode: cashAccount, credit: opts.amount, memo: 'Kas/Bank' },
      ],
    });
  }
  return { payment, status };
}

/** Handle a Flip Accept-Payment callback: reconcile the matching AR invoice. */
export async function handleFlipCallback(data: { id?: string; bill_link?: string; amount?: number; status?: string; sender_bank?: string }) {
  if (data.status !== 'SUCCESSFUL') return { matched: false, reason: `status ${data.status}` };
  const billLink = String(data.bill_link ?? '');
  const invoice = await prisma.invoice.findFirst({ where: { flipBillId: billLink, status: { not: 'PAID' } } });
  if (!invoice) return { matched: false, reason: 'no matching unpaid invoice' };

  const due = Number(invoice.total) - Number(invoice.paidAmount);
  const amount = Number(data.amount) > 0 ? Math.min(Number(data.amount), due) : due;
  await postPayment({ invoiceId: invoice.id, amount, method: 'VA', reference: `FLIP-${data.id ?? billLink}${data.sender_bank ? '-' + data.sender_bank : ''}` });
  return { matched: true, invoice: invoice.number, amount };
}
