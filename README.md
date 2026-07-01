# 🌶️ ERP KOKITA — Sistem ERP Manufaktur F&B (End-to-End)

ERP operasional profesional untuk pabrik makanan & minuman (bumbu/saus) skala nasional.
Memetakan seluruh perjalanan **dari pengadaan bahan baku (cabai, rempah, botol) hingga
produk sampai ke distributor** — tanpa data terputus.

## Stack
- **Backend**: Node.js + TypeScript (ESM) + Express + Prisma + **PostgreSQL** · JWT auth · RBAC
- **Frontend**: React 18 + Vite 6 + Tailwind CSS 4 + TanStack Query + Zustand
- (Roadmap VPS): MinIO (object storage dokumen), Redis (cache/queue), Docker Compose + Nginx

## Menjalankan
```bash
./start-dev.sh
# Web:  http://localhost:5174     API: http://localhost:5002
# Login: admin / admin123  (semua role: <username_role> / admin123)
```
Prasyarat: PostgreSQL 16 aktif di `localhost:5432` (user `postgres`). Script otomatis membuat
DB `erp_kokita_db`, migrate, dan seed.

## Login demo per role
`admin` (Super Admin), `executive`, `finance_controller`, `production_manager`,
`qa_manager`, `b2b_sales`, `purchasing_staff`, `inventory_manager`, … (20 role, semua `admin123`).

## Arsitektur Modul (End-to-End)
| Fase | Modul |
|------|-------|
| **Hulu** | MRP · Procurement (PR→PO→Approval→GRN) · Vendor Management & Evaluasi |
| **Inti** | WMS (stok batch/lot, **FEFO**, kartu stok) · PPC (BOM multi-level, Work Order, **HPP real-time**) · QC/QA (karantina → uji lab → rilis) · EAM (mesin, OEE, maintenance) |
| **Hilir** | Sales & Order (pricing tier, diskon, kanal) · CRM B2B (pipeline, komplain) · Logistics & Fleet (armada, rute, BBM, tol) |
| **Fondasi** | Finance (GL double-entry, AR/AP, faktur PPN/VA, **HPP manufaktur**) · HRIS & Payroll (shift, direct labor) · BI Executive Dashboard (margin, OEE, AR) |
| **Advanced** | R&D/PLM (sandbox formulasi + simulasi HPP) · **Mock Recall & Traceability** · DMS (Halal/BPOM/ISO/HACCP + alert kedaluwarsa) · HSE/Waste (IPAL, limbah organik) |
| **Sistem** | RBAC (**20 role × 148 izin**, matriks granular, SoD) · Master Data · Audit Trail |

## Alur signature yang terbukti jalan (teruji end-to-end)
1. **Fluktuasi harga → HPP otomatis**: harga cabai naik di GRN/PO → `product.standardCost` ter-update
   → BOM HPP & rekomendasi harga jual ikut berubah.
2. **Produksi → HPP real-time**: `Complete Work Order` mengonsumsi bahan via **FEFO**, menghitung
   HPP = (bahan aktual + TKL + overhead) / qty, lalu **posting jurnal** otomatis.
3. **Penjualan → COGS → GL**: SO → Kirim (issue FEFO + jurnal HPP) → Faktur (AR + PPN + Virtual Account).
4. **Mock Recall**: telusuri satu batch (produksi → gudang → pelanggan) dalam hitungan detik.
5. **Double-entry selalu balance** (terverifikasi pada trial balance).

## Struktur
```
backend/
  prisma/schema.prisma   # ~40 model lintas seluruh domain
  prisma/seed.ts         # 20 role + 148 permission + master data KOKITA
  src/services/          # production (HPP), inventory (FEFO), accounting (GL), mrp, recall
  src/modules/           # auth, admin(RBAC), procurement, production, qc, sales, finance, bi, advanced
  src/lib/crud.ts        # CRUD generic ber-permission (menggerakkan ~30 modul)
frontend/
  src/lib/catalog.ts     # registry seluruh modul (nav + RBAC + deskriptor resource)
  src/pages/             # Dashboard, MRP, Procurement, Production, QC, Sales, Finance, Recall, RBAC, R&D
```

## Status
Foundation lengkap & runnable: data model utuh, RBAC penuh, dan alur inti hulu→hilir→fondasi
sudah tersambung end-to-end. Modul long-tail tersedia sebagai CRUD fungsional yang siap diperdalam
(integrasi e-Faktur DJP & payment gateway riil, RFID, dsb. = fase berikutnya).
