import { Router } from 'express';
import { authenticate } from './middleware/auth.js';
import { authRouter } from './modules/auth.js';
import { adminRouter } from './modules/admin.js';
import { procurementRouter } from './modules/procurement.js';
import { productionRouter } from './modules/production.js';
import { qcRouter } from './modules/qc.js';
import { salesRouter } from './modules/sales.js';
import { financeRouter } from './modules/finance.js';
import { biRouter } from './modules/bi.js';
import { advancedRouter } from './modules/advanced.js';
import { inventoryRouter } from './modules/inventory.js';
import { hrRouter } from './modules/hr.js';
import { ppcRouter } from './modules/ppc.js';
import { filesRouter, publicFilesRouter } from './modules/files.js';
import { flipWebhookRouter } from './modules/flipWebhook.js';
import { crudRouter } from './lib/crud.js';
import { nextNumber } from './lib/sequence.js';

export const api = Router();

// Public
api.use('/auth', authRouter);
api.use('/files', publicFilesRouter); // token-authenticated file download (before global auth)
api.use('/flip', flipWebhookRouter);  // Flip payment webhook (token-verified, diteruskan dari gokar)

// Everything below requires a valid token
api.use(authenticate);

// Bespoke business modules
api.use('/admin', adminRouter);
api.use('/procurement', procurementRouter);
api.use('/production', productionRouter);
api.use('/qc', qcRouter);
api.use('/sales', salesRouter);
api.use('/finance', financeRouter);
api.use('/bi', biRouter);
api.use('/advanced', advancedRouter);
api.use('/inventory', inventoryRouter);
api.use('/hr', hrRouter);
api.use('/ppc', ppcRouter);
api.use('/files', filesRouter);

// ── Generic CRUD resources (permission-guarded) ──
// Master data
api.use('/products', crudRouter({ model: 'product', perm: 'master.product', searchFields: ['sku', 'name'], include: { uom: true, category: true }, filterFields: ['type'] }));
api.use('/categories', crudRouter({ model: 'category', perm: 'master.product', searchFields: ['name'] }));
api.use('/uoms', crudRouter({ model: 'uom', perm: 'master.product', searchFields: ['code', 'name'] }));
api.use('/suppliers', crudRouter({ model: 'supplier', perm: 'procurement.supplier', searchFields: ['code', 'name'] }));
api.use('/customers', crudRouter({ model: 'customer', perm: 'sales.customer', searchFields: ['code', 'name'], include: { priceTier: true }, filterFields: ['channel'] }));
api.use('/warehouses', crudRouter({ model: 'warehouse', perm: 'inventory.warehouse', searchFields: ['code', 'name'] }));
api.use('/departments', crudRouter({ model: 'department', perm: 'admin.user', searchFields: ['code', 'name'] }));

// Procurement
api.use('/requisitions', crudRouter({ model: 'purchaseRequisition', perm: 'procurement.pr', include: { lines: { include: { product: true } } } }));
api.use('/purchase-orders', crudRouter({ model: 'purchaseOrder', perm: 'procurement.po', searchFields: ['number'], include: { supplier: true, lines: { include: { product: true } } }, filterFields: ['status'], disable: ['create'] }));
api.use('/goods-receipts', crudRouter({ model: 'goodsReceipt', perm: 'procurement.receive', include: { po: true, lines: { include: { product: true } } }, disable: ['create', 'update'] }));
api.use('/supplier-evaluations', crudRouter({ model: 'supplierEvaluation', perm: 'procurement.supplier', include: { supplier: true } }));

// Inventory / WMS
api.use('/stock-items', crudRouter({ model: 'stockItem', perm: 'inventory.stock', searchFields: ['batchNo'], include: { product: true, warehouse: true, location: true }, filterFields: ['qcStatus', 'productId', 'warehouseId'], disable: ['create'] }));
api.use('/stock-movements', crudRouter({ model: 'stockMovement', perm: 'inventory.stock', include: { warehouse: true }, filterFields: ['type'], disable: ['create', 'update', 'delete'] }));
api.use('/stock-opnames', crudRouter({ model: 'stockOpname', perm: 'inventory.opname', beforeWrite: async (b, _r, mode) => (mode === 'create' ? { ...b, number: b.number ?? await nextNumber('OPN') } : b) }));

// Production
api.use('/boms', crudRouter({ model: 'bom', perm: 'production.bom', searchFields: ['code'], include: { product: true, lines: { include: { product: true } } }, disable: ['create', 'update'] }));
api.use('/work-orders', crudRouter({ model: 'workOrder', perm: 'production.wo', searchFields: ['number'], include: { product: true, bom: true }, filterFields: ['status'], disable: ['create'] }));
api.use('/work-centers', crudRouter({ model: 'workCenter', perm: 'production.plan', searchFields: ['code', 'name'], include: { machine: true }, filterFields: ['isActive'] }));
api.use('/holidays', crudRouter({ model: 'holiday', perm: 'production.plan', searchFields: ['name'], orderBy: { date: 'asc' }, beforeWrite: (b) => ({ ...b, date: b.date ? new Date(b.date) : b.date }) }));

// QC
api.use('/qc-tests', crudRouter({ model: 'qcTest', perm: 'qc.test', searchFields: ['number'], include: { stockItem: { include: { product: true } } }, disable: ['create'] }));

// EAM
api.use('/machines', crudRouter({ model: 'machine', perm: 'eam.machine', searchFields: ['code', 'name'], filterFields: ['status'] }));
api.use('/maintenance-orders', crudRouter({ model: 'maintenanceOrder', perm: 'eam.maintenance', include: { machine: true }, filterFields: ['status'], beforeWrite: async (b, _r, mode) => (mode === 'create' ? { ...b, number: b.number ?? await nextNumber('MO') } : b) }));

// Sales & CRM
api.use('/quotations', crudRouter({ model: 'quotation', perm: 'sales.quotation', searchFields: ['number'], include: { customer: true, lines: { include: { product: true } } }, disable: ['create', 'update'] }));
api.use('/sales-orders', crudRouter({ model: 'salesOrder', perm: 'sales.order', searchFields: ['number'], include: { customer: true, lines: { include: { product: true } } }, filterFields: ['status'], disable: ['create'] }));
api.use('/price-tiers', crudRouter({ model: 'priceTier', perm: 'sales.pricing', searchFields: ['code', 'name'] }));
api.use('/crm-contacts', crudRouter({ model: 'crmContact', perm: 'crm.contact', searchFields: ['name'], include: { customer: true } }));
api.use('/crm-interactions', crudRouter({ model: 'crmInteraction', perm: 'crm.contact', include: { contact: true }, filterFields: ['stage'] }));
api.use('/complaints', crudRouter({ model: 'complaint', perm: 'crm.complaint', searchFields: ['number', 'subject'], include: { customer: true }, filterFields: ['status'], beforeWrite: async (b, _r, mode) => (mode === 'create' ? { ...b, number: b.number ?? await nextNumber('CMP') } : b) }));

// Logistics / Fleet
api.use('/vehicles', crudRouter({ model: 'vehicle', perm: 'logistics.fleet', searchFields: ['plate', 'model'], filterFields: ['status'] }));
api.use('/shipments', crudRouter({ model: 'shipment', perm: 'logistics.shipment', searchFields: ['number'], include: { vehicle: true, so: true }, filterFields: ['status'], disable: ['create'] }));
api.use('/fuel-logs', crudRouter({ model: 'fuelLog', perm: 'logistics.fleet', include: { vehicle: true } }));

// Finance
api.use('/accounts', crudRouter({ model: 'account', perm: 'finance.gl', searchFields: ['code', 'name'], filterFields: ['type'], orderBy: { code: 'asc' } }));

// HRIS
api.use('/employees', crudRouter({ model: 'employee', perm: 'hr.employee', searchFields: ['code', 'name'], include: { department: true } }));
api.use('/attendances', crudRouter({ model: 'attendance', perm: 'hr.attendance', include: { employee: true } }));
api.use('/payrolls', crudRouter({ model: 'payroll', perm: 'hr.payroll', searchFields: ['number'], include: { employee: true } }));

// R&D / PLM
api.use('/formulations', crudRouter({ model: 'formulation', perm: 'rnd.formula', searchFields: ['code', 'name'], include: { lines: { include: { product: true } } }, filterFields: ['status'] }));

// Recall, DMS, HSE
api.use('/recall-events', crudRouter({ model: 'recallEvent', perm: 'recall.trace', searchFields: ['number', 'batchNo'], filterFields: ['status'] }));
api.use('/compliance-docs', crudRouter({ model: 'complianceDoc', perm: 'dms.doc', searchFields: ['code', 'name'], filterFields: ['category', 'status'] }));
api.use('/waste-logs', crudRouter({ model: 'wasteLog', perm: 'hse.waste', searchFields: ['number'], filterFields: ['type'], beforeWrite: async (b, _r, mode) => (mode === 'create' ? { ...b, number: b.number ?? await nextNumber('WST') } : b) }));
