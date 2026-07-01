import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { ok, created, HttpError } from '../lib/http.js';
import { audit } from '../lib/audit.js';
import { nextNumber } from '../lib/sequence.js';
import { requirePermission, type AuthedRequest } from '../middleware/auth.js';
import { issueStockFEFO } from '../services/inventory.js';
import { postJournal } from '../services/accounting.js';

export const salesRouter = Router();

/** Recommended selling price from current HPP + target margin (default 35%). */
salesRouter.get('/price-recommendation/:productId', requirePermission('sales.order.view'), async (req, res) => {
  const product = await prisma.product.findUnique({ where: { id: req.params.productId } });
  if (!product) throw new HttpError(404, 'Produk tidak ditemukan');
  const margin = Number(req.query.margin ?? 35);
  const hpp = Number(product.standardCost);
  const recommended = hpp / (1 - margin / 100);
  ok(res, { productId: product.id, name: product.name, hpp, margin, recommendedPrice: Math.round(recommended), currentPrice: Number(product.sellingPrice) });
});

// ── Quotation ──
salesRouter.post('/quotations', requirePermission('sales.quotation.create'), async (req: AuthedRequest, res) => {
  const { customerId, validUntil, lines = [] } = req.body;
  if (!customerId || !lines.length) throw new HttpError(422, 'customerId & item wajib');
  const total = lines.reduce((s: number, l: any) => s + Number(l.qty) * Number(l.price), 0);
  const number = await nextNumber('QUO');
  const quote = await prisma.quotation.create({
    data: {
      number, customerId, status: 'DRAFT', total, validUntil: validUntil ? new Date(validUntil) : null,
      lines: { create: lines.filter((l: any) => l.productId).map((l: any) => ({ productId: l.productId, qty: Number(l.qty), price: Number(l.price) })) },
    },
    include: { customer: true, lines: { include: { product: true } } },
  });
  await audit(req, 'CREATE', 'quotation', quote.id);
  created(res, quote);
});

/** Convert an accepted quotation into a Sales Order. */
salesRouter.post('/quotations/:id/to-so', requirePermission('sales.order.create'), async (req: AuthedRequest, res) => {
  const quote = await prisma.quotation.findUnique({ where: { id: req.params.id }, include: { lines: true } });
  if (!quote) throw new HttpError(404, 'Quotation tidak ditemukan');
  const totals = recalcSo(quote.lines.map((l) => ({ qty: Number(l.qty), price: Number(l.price) })), 11, 0);
  const number = await nextNumber('SO');
  const so = await prisma.salesOrder.create({
    data: {
      number, customerId: quote.customerId, taxRate: 11, ...totals, note: `Dari quotation ${quote.number}`,
      lines: { create: quote.lines.map((l) => ({ productId: l.productId, qty: l.qty, price: l.price })) },
    },
    include: { customer: true, lines: { include: { product: true } } },
  });
  await prisma.quotation.update({ where: { id: quote.id }, data: { status: 'ACCEPTED' } });
  await audit(req, 'CONVERT', 'quotation', quote.id, { so: number });
  created(res, so);
});

function recalcSo(lines: { qty: number; price: number }[], taxRate: number, discount: number) {
  const subtotal = lines.reduce((s, l) => s + l.qty * l.price, 0);
  const taxable = subtotal - discount;
  const taxAmount = (taxable * taxRate) / 100;
  return { subtotal, discount, taxAmount, total: taxable + taxAmount };
}

salesRouter.post('/orders', requirePermission('sales.order.create'), async (req: AuthedRequest, res) => {
  const { customerId, taxRate = 11, discount = 0, note, lines = [] } = req.body;
  if (!customerId || !lines.length) throw new HttpError(422, 'customerId & item wajib');
  const totals = recalcSo(lines, Number(taxRate), Number(discount));
  const number = await nextNumber('SO');
  const so = await prisma.salesOrder.create({
    data: {
      number, customerId, taxRate, ...totals, note,
      lines: { create: lines.map((l: any) => ({ productId: l.productId, qty: l.qty, price: l.price })) },
    },
    include: { lines: { include: { product: true } }, customer: true },
  });
  await audit(req, 'CREATE', 'salesOrder', so.id);
  created(res, so);
});

salesRouter.post('/orders/:id/confirm', requirePermission('sales.order.update'), async (req: AuthedRequest, res) => {
  const so = await prisma.salesOrder.update({ where: { id: req.params.id }, data: { status: 'CONFIRMED' } });
  await audit(req, 'CONFIRM', 'salesOrder', so.id);
  ok(res, so);
});

/** Deliver: issue finished goods via FEFO, create shipment, post COGS journal. */
salesRouter.post('/orders/:id/deliver', requirePermission('sales.order.update', 'logistics.shipment.create'), async (req: AuthedRequest, res) => {
  const so = await prisma.salesOrder.findUnique({ where: { id: req.params.id }, include: { lines: { include: { product: true } } } });
  if (!so) throw new HttpError(404, 'SO tidak ditemukan');
  if (so.status === 'DELIVERED' || so.status === 'INVOICED') throw new HttpError(400, 'SO sudah dikirim');

  let cogs = 0;
  for (const line of so.lines) {
    const result = await issueStockFEFO({ productId: line.productId, qty: Number(line.qty), refType: 'SALES_ORDER', refId: so.id });
    cogs += result.totalCost;
  }

  const shpNumber = await nextNumber('SHP');
  const shipment = await prisma.shipment.create({
    data: { number: shpNumber, soId: so.id, route: req.body.route, driver: req.body.driver, status: 'IN_TRANSIT', dispatchedAt: new Date() },
  });
  await prisma.salesOrder.update({ where: { id: so.id }, data: { status: 'DELIVERED' } });

  if (cogs > 0) {
    await postJournal({
      memo: `HPP penjualan ${so.number}`, refType: 'SALES_ORDER', refId: so.id,
      lines: [
        { accountCode: '5-1000', debit: cogs, memo: 'Harga Pokok Penjualan' },
        { accountCode: '1-1300', credit: cogs, memo: 'Persediaan Barang Jadi' },
      ],
    });
  }
  await audit(req, 'DELIVER', 'salesOrder', so.id, { shipment: shpNumber, cogs });
  ok(res, { shipment, cogs });
});

/** Invoice the SO → AR invoice + revenue/PPN journal. */
salesRouter.post('/orders/:id/invoice', requirePermission('finance.invoice.create', 'sales.order.update'), async (req: AuthedRequest, res) => {
  const so = await prisma.salesOrder.findUnique({ where: { id: req.params.id } });
  if (!so) throw new HttpError(404, 'SO tidak ditemukan');
  const number = await nextNumber('INV');
  const invoice = await prisma.invoice.create({
    data: {
      number, type: 'AR', customerId: so.customerId, soId: so.id,
      subtotal: so.subtotal, taxRate: so.taxRate, taxAmount: so.taxAmount, total: so.total,
      dueDate: new Date(Date.now() + 30 * 86400000),
      vaNumber: `8808${Date.now().toString().slice(-10)}`, // demo Virtual Account
    },
  });
  await prisma.salesOrder.update({ where: { id: so.id }, data: { status: 'INVOICED' } });
  await postJournal({
    memo: `Faktur penjualan ${number}`, refType: 'INVOICE', refId: invoice.id,
    lines: [
      { accountCode: '1-1100', debit: Number(so.total), memo: 'Piutang Usaha' },
      { accountCode: '4-1000', credit: Number(so.subtotal) - Number(so.discount), memo: 'Pendapatan Penjualan' },
      { accountCode: '2-1100', credit: Number(so.taxAmount), memo: 'PPN Keluaran' },
    ],
  });
  await audit(req, 'INVOICE', 'salesOrder', so.id, { invoice: number });
  created(res, invoice);
});
