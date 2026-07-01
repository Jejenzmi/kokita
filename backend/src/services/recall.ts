import { prisma } from '../lib/prisma.js';

/**
 * Mock Recall traceability — given a batch number, trace the full footprint in
 * seconds: which stock items exist, where, their QC status & quantities, and
 * which customers received product carrying that batch (via complaints/shipments).
 */
export async function traceBatch(batchNo: string) {
  const stockItems = await prisma.stockItem.findMany({
    where: { batchNo },
    include: { product: true, warehouse: true, location: true },
  });

  const movements = await prisma.stockMovement.findMany({
    where: { stockItem: { batchNo } },
    include: { warehouse: true },
    orderBy: { createdAt: 'asc' },
  });

  const workOrders = await prisma.workOrder.findMany({
    where: { batchNo },
    include: { product: true },
  });

  const complaints = await prisma.complaint.findMany({
    where: { batchNo },
    include: { customer: true },
  });

  const qcTests = await prisma.qcTest.findMany({
    where: { stockItem: { batchNo } },
  });

  const onHandQty = stockItems.reduce((s, i) => s + Number(i.qty), 0);
  const totalProduced = workOrders.reduce((s, w) => s + Number(w.producedQty), 0);

  return {
    batchNo,
    summary: {
      onHandQty,
      totalProduced,
      distributedQty: Math.max(0, totalProduced - onHandQty),
      locationsCount: new Set(stockItems.map((i) => i.warehouseId)).size,
      complaintsCount: complaints.length,
    },
    stockItems,
    movements,
    workOrders,
    qcTests,
    affectedCustomers: complaints.map((c) => ({ id: c.customer.id, name: c.customer.name, complaint: c.subject })),
  };
}
