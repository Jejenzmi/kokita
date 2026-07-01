import { prisma } from '../lib/prisma.js';

/**
 * Demand forecast (moving average) dari histori penjualan terkirim.
 * Rata-rata qty per bulan selama `months` bulan terakhir → perkiraan periode target.
 */
export async function movingAverage(months = 3) {
  const since = new Date();
  since.setMonth(since.getMonth() - months);

  const lines = await prisma.salesOrderLine.findMany({
    where: { so: { status: { in: ['DELIVERED', 'INVOICED'] }, orderDate: { gte: since } } },
    include: { product: true },
  });

  const byProduct = new Map<string, { name: string; sku: string; total: number }>();
  for (const l of lines) {
    const cur = byProduct.get(l.productId) ?? { name: l.product.name, sku: l.product.sku, total: 0 };
    cur.total += Number(l.qty);
    byProduct.set(l.productId, cur);
  }

  // Pastikan semua barang jadi muncul (0 bila belum ada histori)
  const fgs = await prisma.product.findMany({ where: { type: 'FINISHED_GOOD', isActive: true } });
  return fgs.map((fg) => {
    const h = byProduct.get(fg.id);
    const avg = h ? Math.round(h.total / months) : 0;
    return { productId: fg.id, sku: fg.sku, name: fg.name, historyQty: h?.total ?? 0, forecastQty: avg };
  });
}

/** Simpan hasil forecast untuk sebuah periode (upsert per produk). */
export async function saveForecast(period: string, method = 'MOVING_AVG') {
  const rows = await movingAverage();
  const saved = [];
  for (const r of rows) {
    const f = await prisma.forecast.upsert({
      where: { productId_period: { productId: r.productId, period } },
      update: { qty: r.forecastQty, method },
      create: { productId: r.productId, period, qty: r.forecastQty, method },
    });
    saved.push(f);
  }
  return saved;
}
