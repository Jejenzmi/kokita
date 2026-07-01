// Central registry of every ERP module: nav grouping, RBAC permission gate,
// and (for data-driven screens) a generic resource descriptor.

export type Fmt = 'money' | 'date' | 'number' | 'status' | 'badge' | 'bool';
export interface Column { key: string; label: string; fmt?: Fmt }
export interface Field {
  name: string; label: string;
  type: 'text' | 'number' | 'date' | 'select' | 'textarea' | 'checkbox' | 'file';
  required?: boolean;
  options?: { value: string; label: string }[];
  optionsFrom?: { endpoint: string; label: string };
}
export interface Resource {
  endpoint: string;
  columns: Column[];
  fields?: Field[];
  searchable?: boolean;
}
export interface NavItem { path: string; label: string; icon: string; perm: string; resource?: Resource; custom?: string }
export interface NavGroup { label: string; accent: string; items: NavItem[] }

const r = (endpoint: string, columns: Column[], opts: Partial<Resource> = {}): Resource => ({ endpoint, columns, searchable: true, ...opts });

export const NAV: NavGroup[] = [
  {
    label: 'Eksekutif',
    accent: '#c81f06',
    items: [
      { path: '/', label: 'Dashboard BI', icon: '📊', perm: 'bi.dashboard.view', custom: 'dashboard' },
    ],
  },
  {
    label: 'Hulu — Supply Chain',
    accent: '#d97706',
    items: [
      { path: '/mrp', label: 'MRP Planner', icon: '🧮', perm: 'procurement.mrp.run', custom: 'mrp' },
      {
        path: '/suppliers', label: 'Vendor / Supplier', icon: '🏭', perm: 'procurement.supplier.view',
        resource: r('/suppliers', [
          { key: 'code', label: 'Kode' }, { key: 'name', label: 'Nama' },
          { key: 'contactName', label: 'Kontak' }, { key: 'phone', label: 'Telepon' },
          { key: 'rating', label: 'Rating', fmt: 'number' }, { key: 'isActive', label: 'Aktif', fmt: 'bool' },
        ], { fields: [
          { name: 'code', label: 'Kode', type: 'text', required: true }, { name: 'name', label: 'Nama', type: 'text', required: true },
          { name: 'contactName', label: 'Kontak', type: 'text' }, { name: 'phone', label: 'Telepon', type: 'text' },
          { name: 'email', label: 'Email', type: 'text' }, { name: 'address', label: 'Alamat', type: 'textarea' },
          { name: 'rating', label: 'Rating (0-5)', type: 'number' },
        ] }),
      },
      {
        path: '/requisitions', label: 'Purchase Requisition', icon: '📝', perm: 'procurement.pr.view',
        resource: r('/requisitions', [
          { key: 'number', label: 'Nomor' }, { key: 'status', label: 'Status', fmt: 'status' },
          { key: 'source', label: 'Sumber', fmt: 'badge' }, { key: 'requestedBy', label: 'Diminta' },
          { key: 'createdAt', label: 'Tanggal', fmt: 'date' },
        ]),
      },
      { path: '/purchase-orders', label: 'Purchase Order', icon: '🛒', perm: 'procurement.po.view', custom: 'procurement' },
      {
        path: '/goods-receipts', label: 'Penerimaan (GRN)', icon: '📦', perm: 'procurement.receive.view',
        resource: r('/goods-receipts', [
          { key: 'number', label: 'Nomor GRN' }, { key: 'po.number', label: 'PO' },
          { key: 'dockNote', label: 'Catatan Dock' }, { key: 'receivedBy', label: 'Penerima' },
          { key: 'receivedAt', label: 'Diterima', fmt: 'date' },
        ]),
      },
      {
        path: '/supplier-evaluations', label: 'Evaluasi Pemasok', icon: '⭐', perm: 'procurement.supplier.view',
        resource: r('/supplier-evaluations', [
          { key: 'supplier.name', label: 'Pemasok' }, { key: 'period', label: 'Periode' },
          { key: 'qualityScore', label: 'Kualitas', fmt: 'number' }, { key: 'deliveryScore', label: 'Pengiriman', fmt: 'number' },
          { key: 'priceScore', label: 'Harga', fmt: 'number' },
        ], { fields: [
          { name: 'supplierId', label: 'Pemasok', type: 'select', required: true, optionsFrom: { endpoint: '/suppliers', label: 'name' } },
          { name: 'period', label: 'Periode (mis. 2026-Q2)', type: 'text', required: true },
          { name: 'qualityScore', label: 'Skor Kualitas (0-5)', type: 'number', required: true },
          { name: 'deliveryScore', label: 'Skor Pengiriman (0-5)', type: 'number', required: true },
          { name: 'priceScore', label: 'Skor Harga (0-5)', type: 'number', required: true },
          { name: 'note', label: 'Catatan', type: 'textarea' },
        ] }),
      },
    ],
  },
  {
    label: 'Inti — Gudang & WMS',
    accent: '#0891b2',
    items: [
      {
        path: '/stock', label: 'Stok / Batch (FEFO)', icon: '🗃️', perm: 'inventory.stock.view',
        resource: r('/stock-items', [
          { key: 'product.name', label: 'Produk' }, { key: 'batchNo', label: 'Batch/Lot' },
          { key: 'warehouse.name', label: 'Gudang' }, { key: 'qty', label: 'Qty', fmt: 'number' },
          { key: 'unitCost', label: 'HPP/unit', fmt: 'money' }, { key: 'expiryDate', label: 'Kadaluarsa', fmt: 'date' },
          { key: 'qcStatus', label: 'Status QC', fmt: 'status' },
        ]),
      },
      {
        path: '/stock-movements', label: 'Kartu Stok', icon: '🔁', perm: 'inventory.stock.view',
        resource: r('/stock-movements', [
          { key: 'type', label: 'Tipe', fmt: 'badge' }, { key: 'warehouse.name', label: 'Gudang' },
          { key: 'qty', label: 'Qty', fmt: 'number' }, { key: 'refType', label: 'Ref' },
          { key: 'createdAt', label: 'Waktu', fmt: 'date' },
        ], { searchable: false }),
      },
      {
        path: '/warehouses', label: 'Gudang', icon: '🏬', perm: 'inventory.warehouse.view',
        resource: r('/warehouses', [
          { key: 'code', label: 'Kode' }, { key: 'name', label: 'Nama' }, { key: 'type', label: 'Tipe', fmt: 'badge' },
          { key: 'isActive', label: 'Aktif', fmt: 'bool' },
        ], { fields: [
          { name: 'code', label: 'Kode', type: 'text', required: true }, { name: 'name', label: 'Nama', type: 'text', required: true },
          { name: 'type', label: 'Tipe', type: 'select', options: [['RAW', 'Bahan Baku'], ['FINISHED', 'Barang Jadi'], ['QUARANTINE', 'Karantina'], ['GENERAL', 'Umum']].map(([value, label]) => ({ value, label })) },
          { name: 'address', label: 'Alamat', type: 'textarea' },
        ] }),
      },
      {
        path: '/stock-opnames', label: 'Stok Opname', icon: '📋', perm: 'inventory.opname.view', custom: 'opname',
      },
    ],
  },
  {
    label: 'PPC — Perencanaan Produksi',
    accent: '#9333ea',
    items: [
      { path: '/forecast', label: 'Demand Forecast', icon: '🔮', perm: 'production.plan.view', custom: 'forecast' },
      { path: '/mps', label: 'Master Production Schedule', icon: '🗓️', perm: 'production.plan.view', custom: 'mps' },
      { path: '/schedule', label: 'Papan Jadwal Produksi', icon: '📆', perm: 'production.wo.view', custom: 'schedule' },
      { path: '/capacity', label: 'Kapasitas Mesin', icon: '📶', perm: 'production.plan.view', custom: 'capacity' },
      { path: '/calendar', label: 'Kalender Kerja', icon: '📅', perm: 'production.plan.view', custom: 'calendar' },
      {
        path: '/work-centers', label: 'Work Center', icon: '🏗️', perm: 'production.plan.view',
        resource: r('/work-centers', [
          { key: 'code', label: 'Kode' }, { key: 'name', label: 'Nama' }, { key: 'machine.name', label: 'Mesin' },
          { key: 'shiftsPerDay', label: 'Shift/hari', fmt: 'number' }, { key: 'minsPerShift', label: 'Menit/shift', fmt: 'number' },
          { key: 'efficiency', label: 'Efisiensi %', fmt: 'number' }, { key: 'isActive', label: 'Aktif', fmt: 'bool' },
        ], { fields: [
          { name: 'code', label: 'Kode', type: 'text', required: true }, { name: 'name', label: 'Nama', type: 'text', required: true },
          { name: 'machineId', label: 'Mesin', type: 'select', optionsFrom: { endpoint: '/machines', label: 'name' } },
          { name: 'shiftsPerDay', label: 'Jumlah Shift/hari', type: 'number' },
          { name: 'minsPerShift', label: 'Menit per Shift', type: 'number' },
          { name: 'shiftStartHour', label: 'Jam Mulai Shift (0-23)', type: 'number' },
          { name: 'efficiency', label: 'Efisiensi % (OEE)', type: 'number' },
          { name: 'costPerHour', label: 'Biaya/jam', type: 'number' },
        ] }),
      },
    ],
  },
  {
    label: 'Inti — Produksi & Kualitas',
    accent: '#7c3aed',
    items: [
      { path: '/boms', label: 'Bill of Materials', icon: '🧾', perm: 'production.bom.view', custom: 'bom' },
      { path: '/work-orders', label: 'Work Order (HPP)', icon: '⚙️', perm: 'production.wo.view', custom: 'production' },
      { path: '/qc', label: 'Quality Control', icon: '🔬', perm: 'qc.test.view', custom: 'qc' },
      {
        path: '/machines', label: 'Mesin (EAM)', icon: '🛠️', perm: 'eam.machine.view',
        resource: r('/machines', [
          { key: 'code', label: 'Kode' }, { key: 'name', label: 'Mesin' }, { key: 'area', label: 'Area' },
          { key: 'status', label: 'Status', fmt: 'status' }, { key: 'oee', label: 'OEE %', fmt: 'number' },
        ], { fields: [
          { name: 'code', label: 'Kode', type: 'text', required: true }, { name: 'name', label: 'Nama Mesin', type: 'text', required: true },
          { name: 'area', label: 'Area', type: 'text' },
          { name: 'status', label: 'Status', type: 'select', options: ['RUNNING', 'IDLE', 'DOWN', 'MAINTENANCE'].map((v) => ({ value: v, label: v })) },
          { name: 'oee', label: 'OEE %', type: 'number' },
        ] }),
      },
      {
        path: '/maintenance', label: 'Maintenance Order', icon: '🔧', perm: 'eam.maintenance.view',
        resource: r('/maintenance-orders', [
          { key: 'number', label: 'Nomor' }, { key: 'machine.name', label: 'Mesin' },
          { key: 'type', label: 'Tipe', fmt: 'badge' }, { key: 'status', label: 'Status', fmt: 'status' },
          { key: 'technician', label: 'Teknisi' },
        ], { fields: [
          { name: 'machineId', label: 'Mesin', type: 'select', required: true, optionsFrom: { endpoint: '/machines', label: 'name' } },
          { name: 'type', label: 'Tipe', type: 'select', options: ['PREVENTIVE', 'CORRECTIVE'].map((v) => ({ value: v, label: v })) },
          { name: 'status', label: 'Status', type: 'select', options: ['OPEN', 'IN_PROGRESS', 'DONE'].map((v) => ({ value: v, label: v })) },
          { name: 'scheduledAt', label: 'Jadwal', type: 'date' },
          { name: 'technician', label: 'Teknisi', type: 'text' }, { name: 'note', label: 'Catatan', type: 'textarea' },
        ] }),
      },
    ],
  },
  {
    label: 'Hilir — Penjualan & CRM',
    accent: '#16a34a',
    items: [
      {
        path: '/customers', label: 'Pelanggan B2B', icon: '🤝', perm: 'sales.customer.view',
        resource: r('/customers', [
          { key: 'code', label: 'Kode' }, { key: 'name', label: 'Nama' }, { key: 'channel', label: 'Kanal', fmt: 'badge' },
          { key: 'priceTier.name', label: 'Tier Harga' }, { key: 'creditLimit', label: 'Limit Kredit', fmt: 'money' },
        ], { fields: [
          { name: 'code', label: 'Kode', type: 'text', required: true }, { name: 'name', label: 'Nama', type: 'text', required: true },
          { name: 'channel', label: 'Kanal', type: 'select', options: ['DISTRIBUTOR', 'HORECA', 'RETAIL', 'WHITELABEL'].map((v) => ({ value: v, label: v })) },
          { name: 'contactName', label: 'Kontak', type: 'text' }, { name: 'phone', label: 'Telepon', type: 'text' },
          { name: 'priceTierId', label: 'Tier Harga', type: 'select', optionsFrom: { endpoint: '/price-tiers', label: 'name' } },
          { name: 'creditLimit', label: 'Limit Kredit', type: 'number' }, { name: 'address', label: 'Alamat', type: 'textarea' },
        ] }),
      },
      { path: '/quotations', label: 'Penawaran', icon: '💬', perm: 'sales.quotation.view', custom: 'quotation' },
      { path: '/sales-orders', label: 'Sales Order', icon: '🧺', perm: 'sales.order.view', custom: 'sales' },
      {
        path: '/price-tiers', label: 'Pricing Tier', icon: '🏷️', perm: 'sales.pricing.view',
        resource: r('/price-tiers', [
          { key: 'code', label: 'Kode' }, { key: 'name', label: 'Nama' }, { key: 'discount', label: 'Diskon %', fmt: 'number' },
        ], { fields: [
          { name: 'code', label: 'Kode', type: 'text', required: true }, { name: 'name', label: 'Nama', type: 'text', required: true },
          { name: 'discount', label: 'Diskon %', type: 'number' },
        ] }),
      },
      {
        path: '/crm-contacts', label: 'Kontak CRM', icon: '📇', perm: 'crm.contact.view',
        resource: r('/crm-contacts', [
          { key: 'name', label: 'Nama' }, { key: 'customer.name', label: 'Pelanggan' },
          { key: 'role', label: 'Jabatan' }, { key: 'phone', label: 'Telepon' }, { key: 'email', label: 'Email' },
        ], { fields: [
          { name: 'customerId', label: 'Pelanggan', type: 'select', required: true, optionsFrom: { endpoint: '/customers', label: 'name' } },
          { name: 'name', label: 'Nama Kontak', type: 'text', required: true }, { name: 'role', label: 'Jabatan', type: 'text' },
          { name: 'phone', label: 'Telepon', type: 'text' }, { name: 'email', label: 'Email', type: 'text' },
        ] }),
      },
      {
        path: '/crm', label: 'CRM Pipeline', icon: '📈', perm: 'crm.contact.view',
        resource: r('/crm-interactions', [
          { key: 'contact.name', label: 'Kontak' }, { key: 'channel', label: 'Kanal', fmt: 'badge' },
          { key: 'stage', label: 'Tahap', fmt: 'status' }, { key: 'summary', label: 'Ringkasan' },
          { key: 'createdAt', label: 'Waktu', fmt: 'date' },
        ], { searchable: false, fields: [
          { name: 'contactId', label: 'Kontak', type: 'select', required: true, optionsFrom: { endpoint: '/crm-contacts', label: 'name' } },
          { name: 'channel', label: 'Kanal', type: 'select', required: true, options: ['WA', 'CALL', 'EMAIL', 'MEETING'].map((v) => ({ value: v, label: v })) },
          { name: 'stage', label: 'Tahap', type: 'select', options: ['LEAD', 'QUALIFIED', 'PROPOSAL', 'NEGOTIATION', 'WON', 'LOST'].map((v) => ({ value: v, label: v })) },
          { name: 'summary', label: 'Ringkasan', type: 'textarea' },
        ] }),
      },
      {
        path: '/complaints', label: 'Komplain', icon: '⚠️', perm: 'crm.complaint.view',
        resource: r('/complaints', [
          { key: 'number', label: 'Nomor' }, { key: 'customer.name', label: 'Pelanggan' },
          { key: 'subject', label: 'Subjek' }, { key: 'batchNo', label: 'Batch' },
          { key: 'severity', label: 'Tingkat', fmt: 'badge' }, { key: 'status', label: 'Status', fmt: 'status' },
        ], { fields: [
          { name: 'customerId', label: 'Pelanggan', type: 'select', required: true, optionsFrom: { endpoint: '/customers', label: 'name' } },
          { name: 'subject', label: 'Subjek', type: 'text', required: true }, { name: 'batchNo', label: 'No. Batch (utk telusur)', type: 'text' },
          { name: 'severity', label: 'Tingkat', type: 'select', options: ['LOW', 'MEDIUM', 'HIGH'].map((v) => ({ value: v, label: v })) },
          { name: 'status', label: 'Status', type: 'select', options: ['OPEN', 'INVESTIGATING', 'RESOLVED'].map((v) => ({ value: v, label: v })) },
        ] }),
      },
    ],
  },
  {
    label: 'Hilir — Logistik & Armada',
    accent: '#2563eb',
    items: [
      {
        path: '/vehicles', label: 'Armada', icon: '🚚', perm: 'logistics.fleet.view',
        resource: r('/vehicles', [
          { key: 'plate', label: 'Plat' }, { key: 'model', label: 'Model' },
          { key: 'capacityKg', label: 'Kapasitas (kg)', fmt: 'number' }, { key: 'status', label: 'Status', fmt: 'status' },
        ], { fields: [
          { name: 'plate', label: 'Plat Nomor', type: 'text', required: true }, { name: 'model', label: 'Model', type: 'text' },
          { name: 'capacityKg', label: 'Kapasitas (kg)', type: 'number' },
          { name: 'status', label: 'Status', type: 'select', options: ['AVAILABLE', 'ON_ROUTE', 'MAINTENANCE'].map((v) => ({ value: v, label: v })) },
        ] }),
      },
      {
        path: '/shipments', label: 'Pengiriman', icon: '🛣️', perm: 'logistics.shipment.view',
        resource: r('/shipments', [
          { key: 'number', label: 'Nomor' }, { key: 'route', label: 'Rute' }, { key: 'driver', label: 'Sopir' },
          { key: 'status', label: 'Status', fmt: 'status' }, { key: 'tollCost', label: 'Biaya Tol', fmt: 'money' },
        ]),
      },
      {
        path: '/fuel', label: 'Log BBM', icon: '⛽', perm: 'logistics.fleet.view',
        resource: r('/fuel-logs', [
          { key: 'vehicle.plate', label: 'Kendaraan' }, { key: 'liters', label: 'Liter', fmt: 'number' },
          { key: 'cost', label: 'Biaya', fmt: 'money' }, { key: 'loggedAt', label: 'Tanggal', fmt: 'date' },
        ], { searchable: false }),
      },
    ],
  },
  {
    label: 'Fondasi — Finance & HR',
    accent: '#0f766e',
    items: [
      { path: '/finance', label: 'General Ledger', icon: '📒', perm: 'finance.gl.view', custom: 'finance' },
      { path: '/invoices', label: 'Faktur (AR/AP)', icon: '🧾', perm: 'finance.invoice.view', custom: 'invoices' },
      {
        path: '/accounts', label: 'Chart of Accounts', icon: '🗂️', perm: 'finance.gl.view',
        resource: r('/accounts', [
          { key: 'code', label: 'Kode' }, { key: 'name', label: 'Nama Akun' }, { key: 'type', label: 'Tipe', fmt: 'badge' },
        ], { fields: [
          { name: 'code', label: 'Kode', type: 'text', required: true }, { name: 'name', label: 'Nama', type: 'text', required: true },
          { name: 'type', label: 'Tipe', type: 'select', options: ['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'COGS', 'EXPENSE'].map((v) => ({ value: v, label: v })) },
        ] }),
      },
      {
        path: '/employees', label: 'Karyawan (HRIS)', icon: '👷', perm: 'hr.employee.view',
        resource: r('/employees', [
          { key: 'code', label: 'NIK' }, { key: 'name', label: 'Nama' }, { key: 'position', label: 'Posisi' },
          { key: 'shift', label: 'Shift', fmt: 'badge' }, { key: 'baseSalary', label: 'Gaji Pokok', fmt: 'money' },
          { key: 'isDirectLabor', label: 'Direct Labor', fmt: 'bool' },
        ], { fields: [
          { name: 'code', label: 'NIK', type: 'text', required: true }, { name: 'name', label: 'Nama', type: 'text', required: true },
          { name: 'position', label: 'Posisi', type: 'text' },
          { name: 'shift', label: 'Shift', type: 'select', options: ['PAGI', 'SIANG', 'MALAM'].map((v) => ({ value: v, label: v })) },
          { name: 'baseSalary', label: 'Gaji Pokok', type: 'number' }, { name: 'isDirectLabor', label: 'Direct Labor?', type: 'checkbox' },
        ] }),
      },
      { path: '/payroll', label: 'Payroll', icon: '💵', perm: 'hr.payroll.view', custom: 'payroll' },
    ],
  },
  {
    label: 'Advanced Modules',
    accent: '#be185d',
    items: [
      {
        path: '/rnd', label: 'R&D / PLM', icon: '🧪', perm: 'rnd.formula.view', custom: 'rnd',
      },
      { path: '/recall', label: 'Mock Recall', icon: '🚨', perm: 'recall.trace.view', custom: 'recall' },
      {
        path: '/compliance', label: 'DMS Sertifikasi', icon: '📜', perm: 'dms.doc.view',
        resource: r('/compliance-docs', [
          { key: 'name', label: 'Dokumen' }, { key: 'category', label: 'Kategori', fmt: 'badge' },
          { key: 'number', label: 'Nomor' }, { key: 'expiresAt', label: 'Berlaku s/d', fmt: 'date' },
          { key: 'status', label: 'Status', fmt: 'status' },
        ], { fields: [
          { name: 'code', label: 'Kode', type: 'text', required: true }, { name: 'name', label: 'Nama Dokumen', type: 'text', required: true },
          { name: 'category', label: 'Kategori', type: 'select', options: ['HALAL', 'BPOM', 'ISO', 'HACCP', 'CONTRACT'].map((v) => ({ value: v, label: v })) },
          { name: 'issuer', label: 'Penerbit', type: 'text' }, { name: 'number', label: 'Nomor', type: 'text' }, { name: 'expiresAt', label: 'Berlaku s/d', type: 'date' },
          { name: 'fileUrl', label: 'Unggah Dokumen (PDF/gambar)', type: 'file' },
        ] }),
      },
      {
        path: '/hse', label: 'HSE / Limbah', icon: '♻️', perm: 'hse.waste.view',
        resource: r('/waste-logs', [
          { key: 'number', label: 'Nomor' }, { key: 'type', label: 'Jenis', fmt: 'badge' },
          { key: 'volume', label: 'Volume', fmt: 'number' }, { key: 'unit', label: 'Satuan' },
          { key: 'treatment', label: 'Penanganan' }, { key: 'loggedAt', label: 'Tanggal', fmt: 'date' },
        ], { fields: [
          { name: 'type', label: 'Jenis', type: 'select', required: true, options: ['ORGANIC', 'WASTEWATER', 'PACKAGING'].map((v) => ({ value: v, label: v })) },
          { name: 'volume', label: 'Volume', type: 'number', required: true }, { name: 'unit', label: 'Satuan', type: 'text' },
          { name: 'treatment', label: 'Penanganan (IPAL/kompos)', type: 'text' },
        ] }),
      },
    ],
  },
  {
    label: 'Master & Sistem',
    accent: '#475569',
    items: [
      {
        path: '/products', label: 'Produk & Bahan', icon: '🥫', perm: 'master.product.view',
        resource: r('/products', [
          { key: 'sku', label: 'SKU' }, { key: 'name', label: 'Nama' }, { key: 'type', label: 'Tipe', fmt: 'badge' },
          { key: 'uom.code', label: 'UOM' }, { key: 'standardCost', label: 'HPP', fmt: 'money' },
          { key: 'sellingPrice', label: 'Harga Jual', fmt: 'money' }, { key: 'minStock', label: 'Min Stok', fmt: 'number' },
        ], { fields: [
          { name: 'sku', label: 'SKU', type: 'text', required: true }, { name: 'name', label: 'Nama', type: 'text', required: true },
          { name: 'type', label: 'Tipe', type: 'select', required: true, options: ['RAW_MATERIAL', 'PACKAGING', 'SEMI_FINISHED', 'FINISHED_GOOD'].map((v) => ({ value: v, label: v })) },
          { name: 'uomId', label: 'UOM', type: 'select', required: true, optionsFrom: { endpoint: '/uoms', label: 'name' } },
          { name: 'categoryId', label: 'Kategori', type: 'select', optionsFrom: { endpoint: '/categories', label: 'name' } },
          { name: 'standardCost', label: 'HPP / unit', type: 'number' }, { name: 'sellingPrice', label: 'Harga Jual', type: 'number' },
          { name: 'minStock', label: 'Min Stok', type: 'number' }, { name: 'shelfLifeDays', label: 'Umur Simpan (hari)', type: 'number' },
        ] }),
      },
      { path: '/rbac', label: 'RBAC / Matriks Izin', icon: '🔐', perm: 'admin.role.view', custom: 'rbac' },
      { path: '/users', label: 'Pengguna', icon: '👤', perm: 'admin.user.view', custom: 'users' },
      {
        path: '/audit', label: 'Audit Trail', icon: '🛡️', perm: 'admin.audit.view',
        resource: r('/admin/audit', [
          { key: 'user.username', label: 'User' }, { key: 'action', label: 'Aksi', fmt: 'badge' },
          { key: 'entity', label: 'Entitas' }, { key: 'createdAt', label: 'Waktu', fmt: 'date' },
        ], { searchable: false }),
      },
    ],
  },
];

export const ALL_ITEMS = NAV.flatMap((g) => g.items);
