import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// ───────────────────────── Permission catalog ─────────────────────────
const RESOURCES: [string, string][] = [
  ['master.product', 'Master Data'],
  ['procurement.supplier', 'Procurement'],
  ['procurement.pr', 'Procurement'],
  ['procurement.po', 'Procurement'],
  ['inventory.warehouse', 'Inventory & WMS'],
  ['inventory.stock', 'Inventory & WMS'],
  ['inventory.opname', 'Inventory & WMS'],
  ['production.bom', 'Produksi'],
  ['production.wo', 'Produksi'],
  ['production.plan', 'Produksi'],
  ['qc.test', 'Quality (QC/QA)'],
  ['eam.machine', 'Maintenance (EAM)'],
  ['eam.maintenance', 'Maintenance (EAM)'],
  ['sales.customer', 'Sales & CRM'],
  ['sales.quotation', 'Sales & CRM'],
  ['sales.order', 'Sales & CRM'],
  ['sales.pricing', 'Sales & CRM'],
  ['crm.contact', 'Sales & CRM'],
  ['crm.complaint', 'Sales & CRM'],
  ['logistics.fleet', 'Logistics'],
  ['logistics.shipment', 'Logistics'],
  ['finance.gl', 'Finance'],
  ['finance.invoice', 'Finance'],
  ['finance.payment', 'Finance'],
  ['hr.employee', 'HR & Payroll'],
  ['hr.attendance', 'HR & Payroll'],
  ['hr.payroll', 'HR & Payroll'],
  ['rnd.formula', 'R&D / PLM'],
  ['recall.trace', 'Recall & Traceability'],
  ['dms.doc', 'DMS Compliance'],
  ['hse.waste', 'HSE & Waste'],
  ['bi.dashboard', 'Business Intelligence'],
  ['admin.user', 'Sistem & RBAC'],
  ['admin.role', 'Sistem & RBAC'],
  ['admin.audit', 'Sistem & RBAC'],
];

const ACTIONS: [string, string, string][] = [
  ['procurement.mrp.run', 'Procurement', 'Jalankan kalkulasi MRP'],
  ['procurement.po.approve', 'Procurement', 'Setujui Purchase Order'],
  ['procurement.receive', 'Procurement', 'Terima barang (GRN)'],
  ['inventory.receive', 'Inventory & WMS', 'Terima stok ke gudang'],
  ['production.wo.complete', 'Produksi', 'Selesaikan Work Order (hitung HPP)'],
  ['qc.release', 'Quality (QC/QA)', 'Rilis batch dari karantina'],
  ['rnd.formula.approve', 'R&D / PLM', 'Promosikan formula ke BOM produksi'],
  ['recall.trigger', 'Recall & Traceability', 'Picu Mock Recall'],
];

const VERBS = ['view', 'create', 'update', 'delete'] as const;
const all = (p: string) => VERBS.map((v) => `${p}.${v}`);
const view = (p: string) => [`${p}.view`];

// ───────────────────────── Roles + their grants ─────────────────────────
const ROLES: { code: string; name: string; division: string; description: string; isSystem?: boolean; grants: string[] }[] = [
  {
    code: 'SUPER_ADMIN', name: 'Super Admin / System Administrator', division: 'C-Level & IT', isSystem: true,
    description: 'Akses penuh: konfigurasi sistem, RBAC, API & pemeliharaan server.',
    grants: ['*'],
  },
  {
    code: 'EXECUTIVE', name: 'Executive / Direktur', division: 'C-Level & IT',
    description: 'Read-only seluruh modul via dashboard BI + approval anggaran & harga.',
    grants: [
      'bi.dashboard.view', ...RESOURCES.map(([p]) => `${p}.view`),
      'procurement.po.approve', 'sales.pricing.update',
    ],
  },
  {
    code: 'FOOD_SCIENTIST', name: 'Food Scientist / R&D Specialist', division: 'R&D & Quality',
    description: 'Sandbox formulasi/BOM, simulasi HPP & version control.',
    grants: [...all('rnd.formula'), ...view('production.bom'), ...view('master.product')],
  },
  {
    code: 'QC_INSPECTOR', name: 'QC Inspector', division: 'R&D & Quality',
    description: 'Input hasil uji lab & ubah status batch.',
    grants: [...all('qc.test'), ...view('inventory.stock')],
  },
  {
    code: 'QA_MANAGER', name: 'QA / Compliance Manager', division: 'R&D & Quality',
    description: 'Rilis produk, kelola DMS sertifikasi, picu Mock Recall.',
    grants: [...all('qc.test'), 'qc.release', ...all('dms.doc'), ...all('recall.trace'), 'recall.trigger', ...view('rnd.formula'), 'rnd.formula.approve'],
  },
  {
    code: 'PRODUCTION_OPERATOR', name: 'Production Operator / Supervisor', division: 'Produksi & Maintenance',
    description: 'Lihat Work Order, jalankan BOM, catat scrap.',
    grants: [...view('production.wo'), 'production.wo.complete', 'production.wo.update', ...view('production.bom'), ...view('inventory.stock')],
  },
  {
    code: 'PRODUCTION_MANAGER', name: 'Production Manager (PPC)', division: 'Produksi & Maintenance',
    description: 'Jadwal induk produksi, approval pengeluaran bahan, OEE.',
    grants: [...all('production.bom'), ...all('production.wo'), 'production.wo.complete', ...all('production.plan'), ...view('eam.machine'), ...view('inventory.stock'), ...view('procurement.pr'), 'procurement.mrp.run', 'bi.dashboard.view'],
  },
  {
    code: 'MAINTENANCE_TECH', name: 'Maintenance Technician (EAM)', division: 'Produksi & Maintenance',
    description: 'Perbarui status preventive maintenance & tiket kerusakan.',
    grants: [...all('eam.machine'), ...all('eam.maintenance')],
  },
  {
    code: 'WAREHOUSE_OPERATOR', name: 'Warehouse Operator', division: 'Gudang & Logistik',
    description: 'Scan barang masuk/keluar & rotasi FEFO.',
    grants: [...view('inventory.stock'), 'inventory.stock.update', 'inventory.receive', 'procurement.receive', ...view('logistics.shipment')],
  },
  {
    code: 'INVENTORY_MANAGER', name: 'Inventory Manager', division: 'Gudang & Logistik',
    description: 'Stok opname, mutasi antargudang, pelacakan batch/lot.',
    grants: [...all('inventory.stock'), ...all('inventory.opname'), ...all('inventory.warehouse'), 'procurement.receive', ...view('recall.trace'), 'bi.dashboard.view'],
  },
  {
    code: 'FLEET_DISPATCHER', name: 'Fleet / Logistics Dispatcher', division: 'Gudang & Logistik',
    description: 'Jadwal armada, rute, BBM & biaya tol.',
    grants: [...all('logistics.fleet'), ...all('logistics.shipment')],
  },
  {
    code: 'PURCHASING_STAFF', name: 'Purchasing Staff / Buyer', division: 'Procurement',
    description: 'Cari vendor, buat PO dari MRP, input harga komoditas.',
    grants: [...all('procurement.pr'), ...view('procurement.po'), 'procurement.po.create', 'procurement.po.update', ...all('procurement.supplier'), ...view('master.product'), 'procurement.mrp.run'],
  },
  {
    code: 'PROCUREMENT_MANAGER', name: 'Procurement Manager', division: 'Procurement',
    description: 'Approval PO bernilai tinggi, evaluasi pemasok, kontrak.',
    grants: [...all('procurement.pr'), ...all('procurement.po'), 'procurement.po.approve', 'procurement.mrp.run', ...all('procurement.supplier'), ...view('master.product'), 'bi.dashboard.view'],
  },
  {
    code: 'B2B_SALES', name: 'B2B Sales / Account Executive', division: 'Penjualan & CRM',
    description: 'CRM & WA-CRM, pipeline, draft quotation.',
    grants: [...all('sales.quotation'), ...view('sales.order'), 'sales.order.create', 'sales.order.update', ...all('crm.contact'), ...all('crm.complaint'), ...all('sales.customer'), ...view('master.product')],
  },
  {
    code: 'SALES_MANAGER', name: 'Sales Manager', division: 'Penjualan & CRM',
    description: 'Approval pricing tier, diskon, skema white-label.',
    grants: [...all('sales.quotation'), ...all('sales.order'), ...all('sales.pricing'), ...all('sales.customer'), ...all('crm.contact'), ...all('crm.complaint'), 'bi.dashboard.view'],
  },
  {
    code: 'AR_AP_STAFF', name: 'A/R & A/P Staff', division: 'Finance & Akuntansi',
    description: 'Kelola faktur AP/AR & cetak invoice.',
    grants: [...all('finance.invoice'), ...all('finance.payment'), ...view('finance.gl')],
  },
  {
    code: 'TAX_ACCOUNTANT', name: 'Tax Accountant', division: 'Finance & Akuntansi',
    description: 'Integrasi e-Faktur DJP, faktur pajak, kustomisasi PPN.',
    grants: [...view('finance.invoice'), 'finance.invoice.update', ...view('finance.gl'), ...view('dms.doc')],
  },
  {
    code: 'FINANCE_CONTROLLER', name: 'Finance Controller / Manager', division: 'Finance & Akuntansi',
    description: 'General Ledger, HPP manufaktur, rekonsiliasi, tutup buku.',
    grants: [...all('finance.gl'), ...all('finance.invoice'), ...all('finance.payment'), 'bi.dashboard.view'],
  },
  {
    code: 'HR_PAYROLL', name: 'HR / Payroll Officer', division: 'HR & HSE',
    description: 'Shift, absensi, lembur, slip gaji (Direct Labor).',
    grants: [...all('hr.employee'), ...all('hr.attendance'), ...all('hr.payroll')],
  },
  {
    code: 'HSE_OFFICER', name: 'HSE Officer', division: 'HR & HSE',
    description: 'Laporan limbah organik & IPAL.',
    grants: [...all('hse.waste'), ...view('dms.doc')],
  },
];

async function main() {
  console.log('🌶️  Seeding ERP KOKITA...');

  // Idempotent reset (child → parent)
  const truncate = [
    'journalLine', 'journalEntry', 'payment', 'invoice', 'fuelLog', 'shipment',
    'crmInteraction', 'crmContact', 'complaint', 'quotationLine', 'quotation',
    'salesOrderLine', 'salesOrder', 'priceTierItem', 'priceTier',
    'qcTest', 'stockMovement', 'stockItem', 'stockOpname',
    'goodsReceiptLine', 'goodsReceipt', 'purchaseOrderLine', 'purchaseOrder',
    'purchaseRequisitionLine', 'purchaseRequisition', 'supplierEvaluation',
    'workOrder', 'bomLine', 'bom', 'formulationLine', 'formulation',
    'maintenanceOrder', 'machine', 'recallEvent', 'complianceDoc', 'wasteLog',
    'attendance', 'payroll', 'employee',
    'binLocation', 'warehouse', 'product', 'category', 'uom',
    'customer', 'supplier', 'account', 'numberSequence',
    'auditLog', 'rolePermission', 'permission', 'user', 'role', 'department', 'setting',
  ];
  for (const t of truncate) await (prisma as any)[t].deleteMany();

  // ── Permissions ──
  const permData = [
    ...RESOURCES.flatMap(([p, mod]) => all(p).map((code) => ({ code, module: mod, description: code }))),
    ...ACTIONS.map(([code, mod, desc]) => ({ code, module: mod, description: desc })),
  ];
  await prisma.permission.createMany({ data: permData, skipDuplicates: true });
  const permissions = await prisma.permission.findMany();
  const permByCode = new Map(permissions.map((p) => [p.code, p.id]));

  // ── Roles ──
  for (const r of ROLES) {
    const role = await prisma.role.create({
      data: { code: r.code, name: r.name, division: r.division, description: r.description, isSystem: r.isSystem ?? false },
    });
    const grantCodes = r.grants.includes('*') ? [] : r.grants.filter((g) => permByCode.has(g));
    if (grantCodes.length) {
      await prisma.rolePermission.createMany({
        data: grantCodes.map((g) => ({ roleId: role.id, permissionId: permByCode.get(g)! })),
        skipDuplicates: true,
      });
    }
  }
  const roles = await prisma.role.findMany();
  const roleByCode = new Map(roles.map((r) => [r.code, r.id]));

  // ── Departments ──
  const depts = await Promise.all([
    prisma.department.create({ data: { code: 'PROD', name: 'Produksi' } }),
    prisma.department.create({ data: { code: 'WH', name: 'Gudang & Logistik' } }),
    prisma.department.create({ data: { code: 'FIN', name: 'Finance & Akuntansi' } }),
    prisma.department.create({ data: { code: 'QA', name: 'Quality & R&D' } }),
  ]);

  // ── Users: 1 per role ──
  const pwd = await bcrypt.hash('admin123', 10);
  await prisma.user.create({
    data: { username: 'admin', fullName: 'Administrator KOKITA', email: 'admin@kokita.id', position: 'System Administrator', passwordHash: pwd, roleId: roleByCode.get('SUPER_ADMIN')!, departmentId: depts[2].id },
  });
  for (const r of ROLES) {
    if (r.code === 'SUPER_ADMIN') continue;
    const uname = r.code.toLowerCase();
    await prisma.user.create({
      data: { username: uname, fullName: r.name, email: `${uname}@kokita.id`, position: r.name, passwordHash: pwd, roleId: roleByCode.get(r.code)! },
    });
  }

  // ── Chart of Accounts ──
  const accounts = [
    ['1-1010', 'Kas', 'ASSET'], ['1-1020', 'Bank BCA', 'ASSET'], ['1-1100', 'Piutang Usaha', 'ASSET'],
    ['1-1200', 'Persediaan Bahan Baku', 'ASSET'], ['1-1300', 'Persediaan Barang Jadi', 'ASSET'], ['1-1500', 'PPN Masukan', 'ASSET'],
    ['2-1000', 'Hutang Usaha', 'LIABILITY'], ['2-1100', 'PPN Keluaran', 'LIABILITY'],
    ['3-1000', 'Modal Disetor', 'EQUITY'],
    ['4-1000', 'Pendapatan Penjualan', 'REVENUE'],
    ['5-1000', 'Harga Pokok Penjualan', 'COGS'], ['5-2000', 'Biaya Tenaga Kerja Langsung', 'COGS'], ['5-3000', 'Overhead Pabrik', 'COGS'],
    ['6-1000', 'Beban Operasional', 'EXPENSE'],
  ];
  await prisma.account.createMany({ data: accounts.map(([code, name, type]) => ({ code, name, type })) });

  // ── UOM & Categories ──
  const uoms: Record<string, string> = {};
  for (const [code, name] of [['KG', 'Kilogram'], ['GRAM', 'Gram'], ['LITER', 'Liter'], ['PCS', 'Pieces'], ['BOTOL', 'Botol'], ['DUS', 'Dus']]) {
    const u = await prisma.uom.create({ data: { code, name } });
    uoms[code] = u.id;
  }
  const catRaw = await prisma.category.create({ data: { name: 'Bahan Baku', kind: 'RAW_MATERIAL' } });
  const catPack = await prisma.category.create({ data: { name: 'Kemasan', kind: 'PACKAGING' } });
  const catFg = await prisma.category.create({ data: { name: 'Barang Jadi', kind: 'FINISHED_GOOD' } });

  // ── Products ──
  const P: Record<string, any> = {};
  const mk = async (sku: string, name: string, type: string, uom: string, cat: string, cost: number, price = 0, opts: any = {}) => {
    P[sku] = await prisma.product.create({
      data: { sku, name, type, uomId: uoms[uom], categoryId: cat, standardCost: cost, sellingPrice: price, ...opts },
    });
  };
  await mk('RM-CABAI', 'Cabai Merah Keriting', 'RAW_MATERIAL', 'KG', catRaw.id, 45000, 0, { minStock: 200, shelfLifeDays: 14 });
  await mk('RM-BWPUTIH', 'Bawang Putih', 'RAW_MATERIAL', 'KG', catRaw.id, 38000, 0, { minStock: 100, shelfLifeDays: 60 });
  await mk('RM-GULA', 'Gula Pasir', 'RAW_MATERIAL', 'KG', catRaw.id, 15000, 0, { minStock: 150, shelfLifeDays: 365 });
  await mk('RM-GARAM', 'Garam Industri', 'RAW_MATERIAL', 'KG', catRaw.id, 8000, 0, { minStock: 100, shelfLifeDays: 730 });
  await mk('RM-CUKA', 'Cuka Makan', 'RAW_MATERIAL', 'LITER', catRaw.id, 12000, 0, { minStock: 80, shelfLifeDays: 365 });
  await mk('RM-REMPAH', 'Rempah Campuran Rendang', 'RAW_MATERIAL', 'KG', catRaw.id, 85000, 0, { minStock: 50, shelfLifeDays: 180 });
  await mk('PK-BOTOL340', 'Botol Kaca 340ml', 'PACKAGING', 'PCS', catPack.id, 2200, 0, { minStock: 5000 });
  await mk('PK-TUTUP', 'Tutup Botol', 'PACKAGING', 'PCS', catPack.id, 350, 0, { minStock: 5000 });
  await mk('PK-LABEL-SB', 'Label Sambal Bawang', 'PACKAGING', 'PCS', catPack.id, 500, 0, { minStock: 5000 });
  await mk('PK-DUS', 'Dus Karton isi 24', 'PACKAGING', 'PCS', catPack.id, 4500, 0, { minStock: 500 });
  await mk('FG-SAMBAL340', 'Sambal Bawang KOKITA 340ml', 'FINISHED_GOOD', 'BOTOL', catFg.id, 0, 18500, { shelfLifeDays: 365 });
  await mk('FG-SAUSTOMAT', 'Saus Tomat KOKITA 340ml', 'FINISHED_GOOD', 'BOTOL', catFg.id, 0, 15000, { shelfLifeDays: 365 });
  await mk('FG-BUMBURDG', 'Bumbu Inti Rendang KOKITA', 'FINISHED_GOOD', 'PCS', catFg.id, 0, 22000, { shelfLifeDays: 270 });

  // ── BOM: Sambal Bawang 340ml, output 100 botol ──
  const bom = await prisma.bom.create({
    data: {
      code: 'BOM-SAMBAL340-1.0', productId: P['FG-SAMBAL340'].id, version: '1.0', outputQty: 100,
      laborCost: 120000, overheadCost: 85000, note: 'Resep produksi massal sambal bawang',
      lines: {
        create: [
          { productId: P['RM-CABAI'].id, qty: 12, scrapRate: 5 },
          { productId: P['RM-BWPUTIH'].id, qty: 5, scrapRate: 3 },
          { productId: P['RM-GARAM'].id, qty: 1 },
          { productId: P['RM-CUKA'].id, qty: 2 },
          { productId: P['PK-BOTOL340'].id, qty: 100 },
          { productId: P['PK-TUTUP'].id, qty: 100 },
          { productId: P['PK-LABEL-SB'].id, qty: 100 },
        ],
      },
    },
  });

  // ── Warehouses ──
  const whRaw = await prisma.warehouse.create({ data: { code: 'WH-RAW', name: 'Gudang Bahan Baku', type: 'RAW' } });
  const whFg = await prisma.warehouse.create({ data: { code: 'WH-FG', name: 'Gudang Barang Jadi', type: 'FINISHED' } });
  await prisma.warehouse.create({ data: { code: 'WH-QC', name: 'Area Karantina QC', type: 'QUARANTINE' } });

  // ── Stock items (PASSED raw materials so production can run; one quarantine batch) ──
  const today = new Date();
  const exp = (d: number) => new Date(today.getTime() + d * 86400000);
  const stock = async (sku: string, wh: string, batch: string, qty: number, cost: number, days: number | null, qc = 'PASSED') => {
    const item = await prisma.stockItem.create({
      data: { productId: P[sku].id, warehouseId: wh, batchNo: batch, qty, unitCost: cost, expiryDate: days ? exp(days) : null, qcStatus: qc },
    });
    await prisma.stockMovement.create({ data: { stockItemId: item.id, warehouseId: wh, type: 'RECEIPT', qty } });
  };
  await stock('RM-CABAI', whRaw.id, 'CABAI-2606A', 350, 45000, 14);
  await stock('RM-BWPUTIH', whRaw.id, 'BWP-2606A', 180, 38000, 60);
  await stock('RM-GARAM', whRaw.id, 'GRM-2606A', 220, 8000, 730);
  await stock('RM-CUKA', whRaw.id, 'CUKA-2606A', 150, 12000, 365);
  await stock('PK-BOTOL340', whRaw.id, 'BTL-2606A', 12000, 2200, null);
  await stock('PK-TUTUP', whRaw.id, 'TTP-2606A', 12000, 350, null);
  await stock('PK-LABEL-SB', whRaw.id, 'LBL-2606A', 12000, 500, null);
  await stock('FG-SAMBAL340', whFg.id, 'WO-SAMBAL-001', 2400, 11200, 365);
  await stock('RM-CABAI', whRaw.id, 'CABAI-2606B', 120, 47000, 12, 'QUARANTINE'); // awaiting QC

  // ── Suppliers, Customers, Price tiers ──
  const supCabai = await prisma.supplier.create({ data: { code: 'SUP-001', name: 'PT Cabai Nusantara', contactName: 'Budi', phone: '0811000111', rating: 4.5 } });
  await prisma.supplier.create({ data: { code: 'SUP-002', name: 'CV Rempah Jaya', contactName: 'Sari', phone: '0811000222', rating: 4.2 } });
  await prisma.supplier.create({ data: { code: 'SUP-003', name: 'PT Kemasan Prima', contactName: 'Andi', phone: '0811000333', rating: 4.8 } });

  const tierGrosir = await prisma.priceTier.create({ data: { code: 'GROSIR', name: 'Distributor Grosir', discount: 12 } });
  await prisma.priceTier.create({ data: { code: 'HORECA', name: 'HORECA', discount: 6 } });
  await prisma.priceTier.create({ data: { code: 'RETAIL', name: 'Ritel', discount: 0 } });

  const custDist = await prisma.customer.create({ data: { code: 'CUST-001', name: 'PT Distributor Maju Bersama', channel: 'DISTRIBUTOR', contactName: 'Pak Joko', phone: '0822000111', priceTierId: tierGrosir.id, creditLimit: 200000000 } });
  await prisma.customer.create({ data: { code: 'CUST-002', name: 'Resto Padang Sederhana', channel: 'HORECA', contactName: 'Uda Rizal', phone: '0822000222' } });
  await prisma.customer.create({ data: { code: 'CUST-003', name: 'Toko Ritel Berkah', channel: 'RETAIL', contactName: 'Bu Wati', phone: '0822000333' } });

  // ── Machines (EAM) with OEE ──
  for (const [code, name, oee, status] of [['MX-01', 'Mixer Industri 500L', 87.5, 'RUNNING'], ['GL-01', 'Mesin Giling Cabai', 91.2, 'RUNNING'], ['FL-01', 'Mesin Filling Botol', 78.3, 'MAINTENANCE'], ['AC-01', 'Autoclave Sterilisasi', 94.0, 'RUNNING']] as const) {
    await prisma.machine.create({ data: { code: code as string, name: name as string, oee: oee as number, status: status as string, area: 'Lantai Produksi' } });
  }

  // ── Compliance docs (some expiring) ──
  await prisma.complianceDoc.createMany({
    data: [
      { code: 'HALAL-001', name: 'Sertifikat Halal MUI', category: 'HALAL', issuer: 'BPJPH', number: 'ID00410000123', expiresAt: exp(45), status: 'EXPIRING' },
      { code: 'BPOM-001', name: 'Izin Edar BPOM MD', category: 'BPOM', issuer: 'BPOM RI', number: 'MD 543210001', expiresAt: exp(400), status: 'VALID' },
      { code: 'ISO-001', name: 'ISO 22000:2018 FSMS', category: 'ISO', issuer: 'SGS', number: 'ISO-22000-998', expiresAt: exp(210), status: 'VALID' },
      { code: 'HACCP-001', name: 'Sertifikat HACCP', category: 'HACCP', issuer: 'SGS', number: 'HACCP-771', expiresAt: exp(20), status: 'EXPIRING' },
    ],
  });

  // ── Vehicles ──
  await prisma.vehicle.create({ data: { plate: 'B 9012 KOK', model: 'Hino Dutra Box', capacityKg: 3000, status: 'AVAILABLE' } });
  await prisma.vehicle.create({ data: { plate: 'B 9034 KOK', model: 'Mitsubishi Colt', capacityKg: 1500, status: 'ON_ROUTE' } });

  // ── Employees (direct labor for HPP) ──
  await prisma.employee.createMany({
    data: [
      { code: 'EMP-001', name: 'Asep Operator', departmentId: depts[0].id, position: 'Operator Produksi', shift: 'PAGI', baseSalary: 4200000, isDirectLabor: true },
      { code: 'EMP-002', name: 'Dewi Operator', departmentId: depts[0].id, position: 'Operator Filling', shift: 'SIANG', baseSalary: 4200000, isDirectLabor: true },
      { code: 'EMP-003', name: 'Rudi Gudang', departmentId: depts[1].id, position: 'Warehouse Staff', shift: 'PAGI', baseSalary: 3800000 },
    ],
  });

  // ── Representative journals so BI dashboard shows margin ──
  const acc = await prisma.account.findMany();
  const accId = new Map(acc.map((a) => [a.code, a.id]));
  const je = async (number: string, memo: string, lines: [string, number, number][]) => {
    await prisma.journalEntry.create({
      data: { number, memo, lines: { create: lines.map(([code, d, c]) => ({ accountId: accId.get(code)!, debit: d, credit: c })) } },
    });
  };
  await je('JE-OPEN', 'Saldo awal modal', [['1-1020', 500000000, 0], ['3-1000', 0, 500000000]]);
  await je('JE-SALE-1', 'Penjualan ke Distributor Maju', [['1-1100', 49950000, 0], ['4-1000', 0, 45000000], ['2-1100', 0, 4950000]]);
  await je('JE-COGS-1', 'HPP penjualan', [['5-1000', 26880000, 0], ['1-1300', 0, 26880000]]);

  // ── A sample invoice + partial payment ──
  const inv = await prisma.invoice.create({
    data: { number: 'INV-2026-000001', type: 'AR', customerId: custDist.id, subtotal: 45000000, taxRate: 11, taxAmount: 4950000, total: 49950000, paidAmount: 20000000, status: 'PARTIAL', dueDate: exp(20), vaNumber: '8808123456789012' },
  });
  await prisma.payment.create({ data: { number: 'PAY-2026-000001', invoiceId: inv.id, amount: 20000000, method: 'VA', reference: 'BCA-VA-0099' } });

  // ── A confirmed sales order so pipeline shows ──
  await prisma.salesOrder.create({
    data: {
      number: 'SO-2026-000001', customerId: custDist.id, status: 'CONFIRMED', taxRate: 11,
      subtotal: 45000000, taxAmount: 4950000, total: 49950000,
      lines: { create: [{ productId: P['FG-SAMBAL340'].id, qty: 2400, price: 18500 }] },
    },
  });

  // ── R&D sandbox formulation ──
  await prisma.formulation.create({
    data: {
      code: 'RND-SAUSTOMAT-0.3', name: 'Saus Tomat Pedas (varian baru)', version: '0.3', status: 'TESTING', targetYield: 100, estimatedHpp: 9800,
      lines: { create: [{ productId: P['RM-CABAI'].id, qty: 4 }, { productId: P['RM-GULA'].id, qty: 6 }, { productId: P['RM-GARAM'].id, qty: 1 }] },
    },
  });

  // ── Number sequences baseline ──
  await prisma.numberSequence.createMany({ data: [{ key: 'INV', prefix: 'INV', nextValue: 2 }, { key: 'SO', prefix: 'SO', nextValue: 2 }, { key: 'PAY', prefix: 'PAY', nextValue: 2 }] });

  console.log(`✅ Seed selesai: ${ROLES.length} role, ${permData.length} permission, ${Object.keys(P).length} produk.`);
  console.log('   Login: admin / admin123  (atau username role, mis. finance_controller / admin123)');
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
