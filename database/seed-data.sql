--
-- PostgreSQL database dump
--

-- Dumped from database version 16.2
-- Dumped by pg_dump version 16.2

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Data for Name: Account; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Account" (id, code, name, type, "isActive") VALUES ('cmr1aaee8005wo2bd7mdek1f0', '1-1010', 'Kas', 'ASSET', true);
INSERT INTO public."Account" (id, code, name, type, "isActive") VALUES ('cmr1aaee8005xo2bd30pkfik7', '1-1020', 'Bank BCA', 'ASSET', true);
INSERT INTO public."Account" (id, code, name, type, "isActive") VALUES ('cmr1aaee8005yo2bdmfjp5kho', '1-1100', 'Piutang Usaha', 'ASSET', true);
INSERT INTO public."Account" (id, code, name, type, "isActive") VALUES ('cmr1aaee8005zo2bd33zjcgw8', '1-1200', 'Persediaan Bahan Baku', 'ASSET', true);
INSERT INTO public."Account" (id, code, name, type, "isActive") VALUES ('cmr1aaee80060o2bd0pvo9fkh', '1-1300', 'Persediaan Barang Jadi', 'ASSET', true);
INSERT INTO public."Account" (id, code, name, type, "isActive") VALUES ('cmr1aaee80061o2bdyuu47dgh', '1-1500', 'PPN Masukan', 'ASSET', true);
INSERT INTO public."Account" (id, code, name, type, "isActive") VALUES ('cmr1aaee80062o2bdhy94ndp6', '2-1000', 'Hutang Usaha', 'LIABILITY', true);
INSERT INTO public."Account" (id, code, name, type, "isActive") VALUES ('cmr1aaee80063o2bdgk9ofaqj', '2-1100', 'PPN Keluaran', 'LIABILITY', true);
INSERT INTO public."Account" (id, code, name, type, "isActive") VALUES ('cmr1aaee80064o2bd6953qr5t', '3-1000', 'Modal Disetor', 'EQUITY', true);
INSERT INTO public."Account" (id, code, name, type, "isActive") VALUES ('cmr1aaee80065o2bdumikqc3s', '4-1000', 'Pendapatan Penjualan', 'REVENUE', true);
INSERT INTO public."Account" (id, code, name, type, "isActive") VALUES ('cmr1aaee80066o2bd2veqdlu0', '5-1000', 'Harga Pokok Penjualan', 'COGS', true);
INSERT INTO public."Account" (id, code, name, type, "isActive") VALUES ('cmr1aaee80067o2bdvg4y9zwn', '5-2000', 'Biaya Tenaga Kerja Langsung', 'COGS', true);
INSERT INTO public."Account" (id, code, name, type, "isActive") VALUES ('cmr1aaee80068o2bd10u9ufua', '5-3000', 'Overhead Pabrik', 'COGS', true);
INSERT INTO public."Account" (id, code, name, type, "isActive") VALUES ('cmr1aaee80069o2bdfqsy6ini', '6-1000', 'Beban Operasional', 'EXPENSE', true);


--
-- Data for Name: Department; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Department" (id, code, name) VALUES ('cmr1aaeam004oo2bd7nkphy1m', 'PROD', 'Produksi');
INSERT INTO public."Department" (id, code, name) VALUES ('cmr1aaeas004po2bdkne5nh4e', 'QA', 'Quality & R&D');
INSERT INTO public."Department" (id, code, name) VALUES ('cmr1aaeas004qo2bdkggopukz', 'WH', 'Gudang & Logistik');
INSERT INTO public."Department" (id, code, name) VALUES ('cmr1aaeat004ro2bd710hwbk5', 'FIN', 'Finance & Akuntansi');


--
-- Data for Name: Employee; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Employee" (id, code, name, "departmentId", "position", shift, "baseSalary", "isDirectLabor", "isActive") VALUES ('cmr1aaefj0096o2bdtqivtjos', 'EMP-001', 'Asep Operator', 'cmr1aaeam004oo2bd7nkphy1m', 'Operator Produksi', 'PAGI', 4200000.00, true, true);
INSERT INTO public."Employee" (id, code, name, "departmentId", "position", shift, "baseSalary", "isDirectLabor", "isActive") VALUES ('cmr1aaefj0097o2bdeq524ny8', 'EMP-002', 'Dewi Operator', 'cmr1aaeam004oo2bd7nkphy1m', 'Operator Filling', 'SIANG', 4200000.00, true, true);
INSERT INTO public."Employee" (id, code, name, "departmentId", "position", shift, "baseSalary", "isDirectLabor", "isActive") VALUES ('cmr1aaefj0098o2bdfpcif442', 'EMP-003', 'Rudi Gudang', 'cmr1aaeas004qo2bdkggopukz', 'Warehouse Staff', 'PAGI', 3800000.00, false, true);


--
-- Data for Name: Attendance; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Data for Name: Role; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Role" (id, code, name, division, description, "isSystem", "createdAt") VALUES ('cmr1aae900044o2bd3xmynm59', 'SUPER_ADMIN', 'Super Admin / System Administrator', 'C-Level & IT', 'Akses penuh: konfigurasi sistem, RBAC, API & pemeliharaan server.', true, '2026-06-30 23:34:40.549');
INSERT INTO public."Role" (id, code, name, division, description, "isSystem", "createdAt") VALUES ('cmr1aae940045o2bd76n82d2n', 'EXECUTIVE', 'Executive / Direktur', 'C-Level & IT', 'Read-only seluruh modul via dashboard BI + approval anggaran & harga.', false, '2026-06-30 23:34:40.552');
INSERT INTO public."Role" (id, code, name, division, description, "isSystem", "createdAt") VALUES ('cmr1aae9c0046o2bduaa40pqr', 'FOOD_SCIENTIST', 'Food Scientist / R&D Specialist', 'R&D & Quality', 'Sandbox formulasi/BOM, simulasi HPP & version control.', false, '2026-06-30 23:34:40.56');
INSERT INTO public."Role" (id, code, name, division, description, "isSystem", "createdAt") VALUES ('cmr1aae9e0047o2bdlip1y5ej', 'QC_INSPECTOR', 'QC Inspector', 'R&D & Quality', 'Input hasil uji lab & ubah status batch.', false, '2026-06-30 23:34:40.563');
INSERT INTO public."Role" (id, code, name, division, description, "isSystem", "createdAt") VALUES ('cmr1aae9h0048o2bd8xaogu8r', 'QA_MANAGER', 'QA / Compliance Manager', 'R&D & Quality', 'Rilis produk, kelola DMS sertifikasi, picu Mock Recall.', false, '2026-06-30 23:34:40.565');
INSERT INTO public."Role" (id, code, name, division, description, "isSystem", "createdAt") VALUES ('cmr1aae9k0049o2bdr5aimpfx', 'PRODUCTION_OPERATOR', 'Production Operator / Supervisor', 'Produksi & Maintenance', 'Lihat Work Order, jalankan BOM, catat scrap.', false, '2026-06-30 23:34:40.568');
INSERT INTO public."Role" (id, code, name, division, description, "isSystem", "createdAt") VALUES ('cmr1aae9m004ao2bdin5dobfh', 'PRODUCTION_MANAGER', 'Production Manager (PPC)', 'Produksi & Maintenance', 'Jadwal induk produksi, approval pengeluaran bahan, OEE.', false, '2026-06-30 23:34:40.57');
INSERT INTO public."Role" (id, code, name, division, description, "isSystem", "createdAt") VALUES ('cmr1aae9q004bo2bd0insib66', 'MAINTENANCE_TECH', 'Maintenance Technician (EAM)', 'Produksi & Maintenance', 'Perbarui status preventive maintenance & tiket kerusakan.', false, '2026-06-30 23:34:40.574');
INSERT INTO public."Role" (id, code, name, division, description, "isSystem", "createdAt") VALUES ('cmr1aae9s004co2bdtz7a15b1', 'WAREHOUSE_OPERATOR', 'Warehouse Operator', 'Gudang & Logistik', 'Scan barang masuk/keluar & rotasi FEFO.', false, '2026-06-30 23:34:40.577');
INSERT INTO public."Role" (id, code, name, division, description, "isSystem", "createdAt") VALUES ('cmr1aae9w004do2bdle61u5ed', 'INVENTORY_MANAGER', 'Inventory Manager', 'Gudang & Logistik', 'Stok opname, mutasi antargudang, pelacakan batch/lot.', false, '2026-06-30 23:34:40.581');
INSERT INTO public."Role" (id, code, name, division, description, "isSystem", "createdAt") VALUES ('cmr1aae9z004eo2bdnh1hya3r', 'FLEET_DISPATCHER', 'Fleet / Logistics Dispatcher', 'Gudang & Logistik', 'Jadwal armada, rute, BBM & biaya tol.', false, '2026-06-30 23:34:40.584');
INSERT INTO public."Role" (id, code, name, division, description, "isSystem", "createdAt") VALUES ('cmr1aaea2004fo2bdzax6w6pl', 'PURCHASING_STAFF', 'Purchasing Staff / Buyer', 'Procurement', 'Cari vendor, buat PO dari MRP, input harga komoditas.', false, '2026-06-30 23:34:40.586');
INSERT INTO public."Role" (id, code, name, division, description, "isSystem", "createdAt") VALUES ('cmr1aaea4004go2bdytxsfzkw', 'PROCUREMENT_MANAGER', 'Procurement Manager', 'Procurement', 'Approval PO bernilai tinggi, evaluasi pemasok, kontrak.', false, '2026-06-30 23:34:40.589');
INSERT INTO public."Role" (id, code, name, division, description, "isSystem", "createdAt") VALUES ('cmr1aaea6004ho2bdoeia1449', 'B2B_SALES', 'B2B Sales / Account Executive', 'Penjualan & CRM', 'CRM & WA-CRM, pipeline, draft quotation.', false, '2026-06-30 23:34:40.591');
INSERT INTO public."Role" (id, code, name, division, description, "isSystem", "createdAt") VALUES ('cmr1aaea9004io2bda1bb86tg', 'SALES_MANAGER', 'Sales Manager', 'Penjualan & CRM', 'Approval pricing tier, diskon, skema white-label.', false, '2026-06-30 23:34:40.593');
INSERT INTO public."Role" (id, code, name, division, description, "isSystem", "createdAt") VALUES ('cmr1aaeac004jo2bdz1jh9lw7', 'AR_AP_STAFF', 'A/R & A/P Staff', 'Finance & Akuntansi', 'Kelola faktur AP/AR & cetak invoice.', false, '2026-06-30 23:34:40.596');
INSERT INTO public."Role" (id, code, name, division, description, "isSystem", "createdAt") VALUES ('cmr1aaeae004ko2bd9cipaspg', 'TAX_ACCOUNTANT', 'Tax Accountant', 'Finance & Akuntansi', 'Integrasi e-Faktur DJP, faktur pajak, kustomisasi PPN.', false, '2026-06-30 23:34:40.598');
INSERT INTO public."Role" (id, code, name, division, description, "isSystem", "createdAt") VALUES ('cmr1aaeaf004lo2bdtapdwtzs', 'FINANCE_CONTROLLER', 'Finance Controller / Manager', 'Finance & Akuntansi', 'General Ledger, HPP manufaktur, rekonsiliasi, tutup buku.', false, '2026-06-30 23:34:40.6');
INSERT INTO public."Role" (id, code, name, division, description, "isSystem", "createdAt") VALUES ('cmr1aaeah004mo2bdmk15amix', 'HR_PAYROLL', 'HR / Payroll Officer', 'HR & HSE', 'Shift, absensi, lembur, slip gaji (Direct Labor).', false, '2026-06-30 23:34:40.602');
INSERT INTO public."Role" (id, code, name, division, description, "isSystem", "createdAt") VALUES ('cmr1aaeak004no2bd28ynqxn0', 'HSE_OFFICER', 'HSE Officer', 'HR & HSE', 'Laporan limbah organik & IPAL.', false, '2026-06-30 23:34:40.604');


--
-- Data for Name: User; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."User" (id, username, email, "fullName", phone, "position", "photoUrl", "passwordHash", "isActive", "roleId", "departmentId", "createdAt", "updatedAt") VALUES ('cmr1aaedv004to2bdu0n6ha7d', 'admin', 'admin@kokita.id', 'Administrator KOKITA', NULL, 'System Administrator', NULL, '$2a$10$SwUCdYKsCmWDU5QTY0Irue4dqW4LOwhqbl1Y7KTUHORNibQpKhH6C', true, 'cmr1aae900044o2bd3xmynm59', 'cmr1aaeat004ro2bd710hwbk5', '2026-06-30 23:34:40.724', '2026-06-30 23:34:40.724');
INSERT INTO public."User" (id, username, email, "fullName", phone, "position", "photoUrl", "passwordHash", "isActive", "roleId", "departmentId", "createdAt", "updatedAt") VALUES ('cmr1aaedz004vo2bdsbkeh5ni', 'executive', 'executive@kokita.id', 'Executive / Direktur', NULL, 'Executive / Direktur', NULL, '$2a$10$SwUCdYKsCmWDU5QTY0Irue4dqW4LOwhqbl1Y7KTUHORNibQpKhH6C', true, 'cmr1aae940045o2bd76n82d2n', NULL, '2026-06-30 23:34:40.728', '2026-06-30 23:34:40.728');
INSERT INTO public."User" (id, username, email, "fullName", phone, "position", "photoUrl", "passwordHash", "isActive", "roleId", "departmentId", "createdAt", "updatedAt") VALUES ('cmr1aaee0004xo2bdzsdnxs1q', 'food_scientist', 'food_scientist@kokita.id', 'Food Scientist / R&D Specialist', NULL, 'Food Scientist / R&D Specialist', NULL, '$2a$10$SwUCdYKsCmWDU5QTY0Irue4dqW4LOwhqbl1Y7KTUHORNibQpKhH6C', true, 'cmr1aae9c0046o2bduaa40pqr', NULL, '2026-06-30 23:34:40.728', '2026-06-30 23:34:40.728');
INSERT INTO public."User" (id, username, email, "fullName", phone, "position", "photoUrl", "passwordHash", "isActive", "roleId", "departmentId", "createdAt", "updatedAt") VALUES ('cmr1aaee1004zo2bdcbhvuioi', 'qc_inspector', 'qc_inspector@kokita.id', 'QC Inspector', NULL, 'QC Inspector', NULL, '$2a$10$SwUCdYKsCmWDU5QTY0Irue4dqW4LOwhqbl1Y7KTUHORNibQpKhH6C', true, 'cmr1aae9e0047o2bdlip1y5ej', NULL, '2026-06-30 23:34:40.729', '2026-06-30 23:34:40.729');
INSERT INTO public."User" (id, username, email, "fullName", phone, "position", "photoUrl", "passwordHash", "isActive", "roleId", "departmentId", "createdAt", "updatedAt") VALUES ('cmr1aaee10051o2bds4kfhkfz', 'qa_manager', 'qa_manager@kokita.id', 'QA / Compliance Manager', NULL, 'QA / Compliance Manager', NULL, '$2a$10$SwUCdYKsCmWDU5QTY0Irue4dqW4LOwhqbl1Y7KTUHORNibQpKhH6C', true, 'cmr1aae9h0048o2bd8xaogu8r', NULL, '2026-06-30 23:34:40.73', '2026-06-30 23:34:40.73');
INSERT INTO public."User" (id, username, email, "fullName", phone, "position", "photoUrl", "passwordHash", "isActive", "roleId", "departmentId", "createdAt", "updatedAt") VALUES ('cmr1aaee20053o2bdnl0erh9k', 'production_operator', 'production_operator@kokita.id', 'Production Operator / Supervisor', NULL, 'Production Operator / Supervisor', NULL, '$2a$10$SwUCdYKsCmWDU5QTY0Irue4dqW4LOwhqbl1Y7KTUHORNibQpKhH6C', true, 'cmr1aae9k0049o2bdr5aimpfx', NULL, '2026-06-30 23:34:40.73', '2026-06-30 23:34:40.73');
INSERT INTO public."User" (id, username, email, "fullName", phone, "position", "photoUrl", "passwordHash", "isActive", "roleId", "departmentId", "createdAt", "updatedAt") VALUES ('cmr1aaee20055o2bdvc47ysdg', 'production_manager', 'production_manager@kokita.id', 'Production Manager (PPC)', NULL, 'Production Manager (PPC)', NULL, '$2a$10$SwUCdYKsCmWDU5QTY0Irue4dqW4LOwhqbl1Y7KTUHORNibQpKhH6C', true, 'cmr1aae9m004ao2bdin5dobfh', NULL, '2026-06-30 23:34:40.73', '2026-06-30 23:34:40.73');
INSERT INTO public."User" (id, username, email, "fullName", phone, "position", "photoUrl", "passwordHash", "isActive", "roleId", "departmentId", "createdAt", "updatedAt") VALUES ('cmr1aaee20057o2bd3te1quka', 'maintenance_tech', 'maintenance_tech@kokita.id', 'Maintenance Technician (EAM)', NULL, 'Maintenance Technician (EAM)', NULL, '$2a$10$SwUCdYKsCmWDU5QTY0Irue4dqW4LOwhqbl1Y7KTUHORNibQpKhH6C', true, 'cmr1aae9q004bo2bd0insib66', NULL, '2026-06-30 23:34:40.731', '2026-06-30 23:34:40.731');
INSERT INTO public."User" (id, username, email, "fullName", phone, "position", "photoUrl", "passwordHash", "isActive", "roleId", "departmentId", "createdAt", "updatedAt") VALUES ('cmr1aaee30059o2bdrigrxlae', 'warehouse_operator', 'warehouse_operator@kokita.id', 'Warehouse Operator', NULL, 'Warehouse Operator', NULL, '$2a$10$SwUCdYKsCmWDU5QTY0Irue4dqW4LOwhqbl1Y7KTUHORNibQpKhH6C', true, 'cmr1aae9s004co2bdtz7a15b1', NULL, '2026-06-30 23:34:40.731', '2026-06-30 23:34:40.731');
INSERT INTO public."User" (id, username, email, "fullName", phone, "position", "photoUrl", "passwordHash", "isActive", "roleId", "departmentId", "createdAt", "updatedAt") VALUES ('cmr1aaee3005bo2bdo0ejfp3v', 'inventory_manager', 'inventory_manager@kokita.id', 'Inventory Manager', NULL, 'Inventory Manager', NULL, '$2a$10$SwUCdYKsCmWDU5QTY0Irue4dqW4LOwhqbl1Y7KTUHORNibQpKhH6C', true, 'cmr1aae9w004do2bdle61u5ed', NULL, '2026-06-30 23:34:40.732', '2026-06-30 23:34:40.732');
INSERT INTO public."User" (id, username, email, "fullName", phone, "position", "photoUrl", "passwordHash", "isActive", "roleId", "departmentId", "createdAt", "updatedAt") VALUES ('cmr1aaee4005do2bdzrshf8t3', 'fleet_dispatcher', 'fleet_dispatcher@kokita.id', 'Fleet / Logistics Dispatcher', NULL, 'Fleet / Logistics Dispatcher', NULL, '$2a$10$SwUCdYKsCmWDU5QTY0Irue4dqW4LOwhqbl1Y7KTUHORNibQpKhH6C', true, 'cmr1aae9z004eo2bdnh1hya3r', NULL, '2026-06-30 23:34:40.732', '2026-06-30 23:34:40.732');
INSERT INTO public."User" (id, username, email, "fullName", phone, "position", "photoUrl", "passwordHash", "isActive", "roleId", "departmentId", "createdAt", "updatedAt") VALUES ('cmr1aaee4005fo2bdfwcy0y9r', 'purchasing_staff', 'purchasing_staff@kokita.id', 'Purchasing Staff / Buyer', NULL, 'Purchasing Staff / Buyer', NULL, '$2a$10$SwUCdYKsCmWDU5QTY0Irue4dqW4LOwhqbl1Y7KTUHORNibQpKhH6C', true, 'cmr1aaea2004fo2bdzax6w6pl', NULL, '2026-06-30 23:34:40.733', '2026-06-30 23:34:40.733');
INSERT INTO public."User" (id, username, email, "fullName", phone, "position", "photoUrl", "passwordHash", "isActive", "roleId", "departmentId", "createdAt", "updatedAt") VALUES ('cmr1aaee4005ho2bdhc031gqx', 'procurement_manager', 'procurement_manager@kokita.id', 'Procurement Manager', NULL, 'Procurement Manager', NULL, '$2a$10$SwUCdYKsCmWDU5QTY0Irue4dqW4LOwhqbl1Y7KTUHORNibQpKhH6C', true, 'cmr1aaea4004go2bdytxsfzkw', NULL, '2026-06-30 23:34:40.733', '2026-06-30 23:34:40.733');
INSERT INTO public."User" (id, username, email, "fullName", phone, "position", "photoUrl", "passwordHash", "isActive", "roleId", "departmentId", "createdAt", "updatedAt") VALUES ('cmr1aaee5005jo2bdw9t7bvgq', 'b2b_sales', 'b2b_sales@kokita.id', 'B2B Sales / Account Executive', NULL, 'B2B Sales / Account Executive', NULL, '$2a$10$SwUCdYKsCmWDU5QTY0Irue4dqW4LOwhqbl1Y7KTUHORNibQpKhH6C', true, 'cmr1aaea6004ho2bdoeia1449', NULL, '2026-06-30 23:34:40.733', '2026-06-30 23:34:40.733');
INSERT INTO public."User" (id, username, email, "fullName", phone, "position", "photoUrl", "passwordHash", "isActive", "roleId", "departmentId", "createdAt", "updatedAt") VALUES ('cmr1aaee5005lo2bdp4pgj12w', 'sales_manager', 'sales_manager@kokita.id', 'Sales Manager', NULL, 'Sales Manager', NULL, '$2a$10$SwUCdYKsCmWDU5QTY0Irue4dqW4LOwhqbl1Y7KTUHORNibQpKhH6C', true, 'cmr1aaea9004io2bda1bb86tg', NULL, '2026-06-30 23:34:40.734', '2026-06-30 23:34:40.734');
INSERT INTO public."User" (id, username, email, "fullName", phone, "position", "photoUrl", "passwordHash", "isActive", "roleId", "departmentId", "createdAt", "updatedAt") VALUES ('cmr1aaee6005no2bdvxsq1vh8', 'ar_ap_staff', 'ar_ap_staff@kokita.id', 'A/R & A/P Staff', NULL, 'A/R & A/P Staff', NULL, '$2a$10$SwUCdYKsCmWDU5QTY0Irue4dqW4LOwhqbl1Y7KTUHORNibQpKhH6C', true, 'cmr1aaeac004jo2bdz1jh9lw7', NULL, '2026-06-30 23:34:40.734', '2026-06-30 23:34:40.734');
INSERT INTO public."User" (id, username, email, "fullName", phone, "position", "photoUrl", "passwordHash", "isActive", "roleId", "departmentId", "createdAt", "updatedAt") VALUES ('cmr1aaee6005po2bdbamsgk2i', 'tax_accountant', 'tax_accountant@kokita.id', 'Tax Accountant', NULL, 'Tax Accountant', NULL, '$2a$10$SwUCdYKsCmWDU5QTY0Irue4dqW4LOwhqbl1Y7KTUHORNibQpKhH6C', true, 'cmr1aaeae004ko2bd9cipaspg', NULL, '2026-06-30 23:34:40.734', '2026-06-30 23:34:40.734');
INSERT INTO public."User" (id, username, email, "fullName", phone, "position", "photoUrl", "passwordHash", "isActive", "roleId", "departmentId", "createdAt", "updatedAt") VALUES ('cmr1aaee6005ro2bd327ck6fm', 'finance_controller', 'finance_controller@kokita.id', 'Finance Controller / Manager', NULL, 'Finance Controller / Manager', NULL, '$2a$10$SwUCdYKsCmWDU5QTY0Irue4dqW4LOwhqbl1Y7KTUHORNibQpKhH6C', true, 'cmr1aaeaf004lo2bdtapdwtzs', NULL, '2026-06-30 23:34:40.735', '2026-06-30 23:34:40.735');
INSERT INTO public."User" (id, username, email, "fullName", phone, "position", "photoUrl", "passwordHash", "isActive", "roleId", "departmentId", "createdAt", "updatedAt") VALUES ('cmr1aaee7005to2bdmis6tuwm', 'hr_payroll', 'hr_payroll@kokita.id', 'HR / Payroll Officer', NULL, 'HR / Payroll Officer', NULL, '$2a$10$SwUCdYKsCmWDU5QTY0Irue4dqW4LOwhqbl1Y7KTUHORNibQpKhH6C', true, 'cmr1aaeah004mo2bdmk15amix', NULL, '2026-06-30 23:34:40.735', '2026-06-30 23:34:40.735');
INSERT INTO public."User" (id, username, email, "fullName", phone, "position", "photoUrl", "passwordHash", "isActive", "roleId", "departmentId", "createdAt", "updatedAt") VALUES ('cmr1aaee7005vo2bdp7syx0p2', 'hse_officer', 'hse_officer@kokita.id', 'HSE Officer', NULL, 'HSE Officer', NULL, '$2a$10$SwUCdYKsCmWDU5QTY0Irue4dqW4LOwhqbl1Y7KTUHORNibQpKhH6C', true, 'cmr1aaeak004no2bd28ynqxn0', NULL, '2026-06-30 23:34:40.736', '2026-06-30 23:34:40.736');


--
-- Data for Name: AuditLog; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1aaqyz0000o2fahfuof30y', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-06-30 23:34:57.035');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1aaxh60001o2faz1bbpwao', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-06-30 23:35:05.466');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1ascuh0002o2fawgst4d7p', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-06-30 23:48:38.538');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1ascwb0007o2fa7ic5shx0', 'cmr1aaedv004to2bdu0n6ha7d', 'CREATE', 'workOrder', 'cmr1ascw00005o2fav11lbf5a', NULL, '::1', '2026-06-30 23:48:38.604');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1aucoq0000o26ay5unw88c', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-06-30 23:50:11.641');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1aucpv0005o26anphfyh0i', 'cmr1aaedv004to2bdu0n6ha7d', 'CREATE', 'workOrder', 'cmr1aucpo0003o26as41capuj', NULL, '::1', '2026-06-30 23:50:11.683');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1aucqy000wo26ara70kwfu', 'cmr1aaedv004to2bdu0n6ha7d', 'COMPLETE', 'workOrder', 'cmr1aucpo0003o26as41capuj', '{"batchNo": "WO-WO-2026-000002", "unitCost": 13047, "laborCost": 120000, "totalCost": 1304700, "materialCost": 1099700, "overheadCost": 85000}', '::1', '2026-06-30 23:50:11.722');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1aucrw0013o26a3b9pk8fj', 'cmr1aaedv004to2bdu0n6ha7d', 'CREATE', 'salesOrder', 'cmr1aucrs000zo26amlydwna3', NULL, '::1', '2026-06-30 23:50:11.756');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1aucrz0015o26a1ewst1wr', 'cmr1aaedv004to2bdu0n6ha7d', 'CONFIRM', 'salesOrder', 'cmr1aucrs000zo26amlydwna3', NULL, '::1', '2026-06-30 23:50:11.759');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1aucs9001ao26a1y2q6m8s', 'cmr1aaedv004to2bdu0n6ha7d', 'DELIVER', 'salesOrder', 'cmr1aucrs000zo26amlydwna3', '{"cogs": 0, "shipment": "SHP-2026-000001"}', '::1', '2026-06-30 23:50:11.77');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1aucsl001lo26abmod9ws0', 'cmr1aaedv004to2bdu0n6ha7d', 'INVOICE', 'salesOrder', 'cmr1aucrs000zo26amlydwna3', '{"invoice": "INV-2026-000002"}', '::1', '2026-06-30 23:50:11.781');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1aucsx001vo26alk3epmsv', 'cmr1aaedv004to2bdu0n6ha7d', 'PAYMENT', 'invoice', 'cmr1aucsd001do26aobl4jgju', '{"amount": 1026750, "method": "VA"}', '::1', '2026-06-30 23:50:11.793');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1auzgh001wo26aiy1hd3va', NULL, 'LOGIN', 'user', 'cmr1aaee6005ro2bd327ck6fm', NULL, '::1', '2026-06-30 23:50:41.153');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1auzj7001xo26as727nf9t', NULL, 'LOGIN', 'user', 'cmr1aaee5005jo2bdw9t7bvgq', NULL, '::1', '2026-06-30 23:50:41.251');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1awwew001yo26akk10s985', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-06-30 23:52:10.52');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1cg05m0000o2tic60uz8nu', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-07-01 00:35:01.45');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1cg0800007o2titok56gcz', 'cmr1aaedv004to2bdu0n6ha7d', 'CREATE', 'salesOrder', 'cmr1cg07l0003o2tiepo78xti', NULL, '::1', '2026-07-01 00:35:01.537');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1cg08a0009o2tin2d9tmfg', 'cmr1aaedv004to2bdu0n6ha7d', 'CONFIRM', 'salesOrder', 'cmr1cg07l0003o2tiepo78xti', NULL, '::1', '2026-07-01 00:35:01.546');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1cg08w000go2tij0bgpio7', 'cmr1aaedv004to2bdu0n6ha7d', 'CREATE', 'bom', 'cmr1cg08p000bo2ti5dl48dya', NULL, '::1', '2026-07-01 00:35:01.568');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1cg09a000no2tijf1u07i8', 'cmr1aaedv004to2bdu0n6ha7d', 'CREATE', 'quotation', 'cmr1cg091000jo2ti0eup161a', NULL, '::1', '2026-07-01 00:35:01.583');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1cg09k000uo2tigqjprunn', 'cmr1aaedv004to2bdu0n6ha7d', 'CONVERT', 'quotation', 'cmr1cg091000jo2ti0eup161a', '{"so": "SO-2026-000004"}', '::1', '2026-07-01 00:35:01.592');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1cg09v000yo2tie54jeuh3', 'cmr1aaedv004to2bdu0n6ha7d', 'CREATE', 'stockOpname', 'cmr1cg09q000wo2ti61w9k60d', '{"note": "opname bulanan", "number": "OPN-2026-000001", "warehouseId": "x"}', '::1', '2026-07-01 00:35:01.603');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1cg0ac0012o2tijwdnp30u', 'cmr1aaedv004to2bdu0n6ha7d', 'CREATE', 'stockOpname', 'cmr1cg0ab0010o2tiw45vn0yl', '{"note": "opname juli", "number": "OPN-2026-000002", "warehouseId": "cmr1aaeer007jo2bdt7ssdux1"}', '::1', '2026-07-01 00:35:01.62');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1cg0b0001bo2tib98p43qi', 'cmr1aaedv004to2bdu0n6ha7d', 'RECONCILE', 'stockOpname', 'cmr1cg0ab0010o2tiw45vn0yl', '{"items": 1}', '::1', '2026-07-01 00:35:01.645');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1cg0bi001so2tibpy4vj35', 'cmr1aaedv004to2bdu0n6ha7d', 'GENERATE', 'payroll', '2026-06', '{"count": 3, "directLaborTotal": 8316000}', '::1', '2026-07-01 00:35:01.662');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1cg0c9001xo2ti2l5onya7', 'cmr1aaedv004to2bdu0n6ha7d', 'CREATE', 'complaint', 'cmr1cg0c4001vo2tib4d8barw', '{"number": "CMP-2026-000001", "batchNo": "WO-SAMBAL-001", "subject": "Botol penyok", "severity": "MEDIUM", "customerId": "cmr1aaefa008to2bdg3zxp4x4"}', '::1', '2026-07-01 00:35:01.689');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1cgd73001yo2timwxqvh5j', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-07-01 00:35:18.351');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1euj8g0000o2tmff8dhfkr', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-07-01 01:42:18.593');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1euj970008o2tmfvay5491', 'cmr1aaedv004to2bdu0n6ha7d', 'GENERATE', 'forecast', '2026-09', '{"count": 3}', '::1', '2026-07-01 01:42:18.619');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1euj9d000go2tmv2xibuc4', 'cmr1aaedv004to2bdu0n6ha7d', 'GENERATE', 'mps', '2026-09', '{"count": 3}', '::1', '2026-07-01 01:42:18.626');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1euj9o000io2tm1iyz4p8z', 'cmr1aaedv004to2bdu0n6ha7d', 'UPDATE', 'mpsEntry', 'cmr1euj9d000eo2tmh7ehrg48', NULL, '::1', '2026-07-01 01:42:18.637');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1euja3000to2tm8i0uvyxs', 'cmr1aaedv004to2bdu0n6ha7d', 'RELEASE', 'mps', '2026-09', '{"generated": 1}', '::1', '2026-07-01 01:42:18.651');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1eujbr001ko2tmns97zsqz', 'cmr1aaedv004to2bdu0n6ha7d', 'ISSUE_MATERIALS', 'workOrder', 'cmr1euj9w000lo2tmramsoxhl', '{"cost": 2199400, "number": "MI-2026-000001"}', '::1', '2026-07-01 01:42:18.711');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1eujbw001mo2tmcvc7zswn', 'cmr1aaedv004to2bdu0n6ha7d', 'PROGRESS', 'workOrderOperation', 'cmr1euj9w000no2tm1385k8fj', '{"status": "DONE"}', '::1', '2026-07-01 01:42:18.717');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1eujcc001zo2tmq6xc9izp', 'cmr1aaedv004to2bdu0n6ha7d', 'COMPLETE', 'workOrder', 'cmr1euj9w000lo2tmramsoxhl', '{"batchNo": "WO-WO-2026-000003", "unitCost": 13047, "laborCost": 240000, "totalCost": 2609400, "materialCost": 2199400, "overheadCost": 170000}', '::1', '2026-07-01 01:42:18.733');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1evgpi0020o2tmw2mzqiu2', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-07-01 01:43:01.974');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1ewcia0021o2tm9tc3tb3v', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-07-01 01:43:43.186');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1ewcik0029o2tml72tj9lu', 'cmr1aaedv004to2bdu0n6ha7d', 'GENERATE', 'forecast', '2026-10', '{"count": 3}', '::1', '2026-07-01 01:43:43.196');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1ewcip002ho2tm52lkb160', 'cmr1aaedv004to2bdu0n6ha7d', 'GENERATE', 'mps', '2026-10', '{"count": 3}', '::1', '2026-07-01 01:43:43.202');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1ewcix002jo2tmjx8hepkn', 'cmr1aaedv004to2bdu0n6ha7d', 'UPDATE', 'mpsEntry', 'cmr1ewcio002fo2tmi8yhsktu', NULL, '::1', '2026-07-01 01:43:43.209');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1ewcj6002uo2tmr7i1kor3', 'cmr1aaedv004to2bdu0n6ha7d', 'RELEASE', 'mps', '2026-10', '{"generated": 1}', '::1', '2026-07-01 01:43:43.219');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1fckpb0000o2unzq0yp6hx', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-07-01 01:56:20.304');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1fckq50008o2unj1hy2o5c', 'cmr1aaedv004to2bdu0n6ha7d', 'GENERATE', 'forecast', '2027-01', '{"count": 3}', '::1', '2026-07-01 01:56:20.334');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1fckqf000go2unt766epsy', 'cmr1aaedv004to2bdu0n6ha7d', 'GENERATE', 'mps', '2027-01', '{"count": 3}', '::1', '2026-07-01 01:56:20.344');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1fckqp000io2unwywxzjxt', 'cmr1aaedv004to2bdu0n6ha7d', 'UPDATE', 'mpsEntry', 'cmr1fckqe000eo2unsqz6h9kb', NULL, '::1', '2026-07-01 01:56:20.354');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1fckqt000ko2unszg031e7', 'cmr1aaedv004to2bdu0n6ha7d', 'UPDATE', 'mpsEntry', 'cmr1fckqc000ao2unrvdeuqdq', NULL, '::1', '2026-07-01 01:56:20.358');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1fckqx000mo2unv01et52n', 'cmr1aaedv004to2bdu0n6ha7d', 'UPDATE', 'mpsEntry', 'cmr1fckqd000co2undyhaps97', NULL, '::1', '2026-07-01 01:56:20.362');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1fckrl0010o2uninjj69s3', 'cmr1aaedv004to2bdu0n6ha7d', 'RELEASE', 'mps', '2027-01', '{"generated": 3}', '::1', '2026-07-01 01:56:20.385');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1fcks10012o2un3pzwy3j8', 'cmr1aaedv004to2bdu0n6ha7d', 'SCHEDULE', 'production', NULL, '{"scheduled": 10, "horizonStart": "2027-01-04T00:00:00.000Z"}', '::1', '2026-07-01 01:56:20.402');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1fzev00013o2un9t6bj3sf', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-07-01 02:14:05.82');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1g0oq00014o2un3tdk3994', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-07-01 02:15:05.256');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1g4mjd0015o2unhpzkblzt', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-07-01 02:18:09.049');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1g5rsk0016o2unnw1lz1ec', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-07-01 02:19:02.516');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1g6uia0017o2unx24v4yhb', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-07-01 02:19:52.691');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1g9qg10018o2unzya0dhby', NULL, 'LOGIN', 'user', 'cmr1aaedz004vo2bdsbkeh5ni', NULL, '::1', '2026-07-01 02:22:07.393');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1g9qjt0019o2un7iruk107', NULL, 'LOGIN', 'user', 'cmr1aaee1004zo2bdcbhvuioi', NULL, '::1', '2026-07-01 02:22:07.529');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1g9qm7001ao2unage3wuol', NULL, 'LOGIN', 'user', 'cmr1aaee5005jo2bdw9t7bvgq', NULL, '::1', '2026-07-01 02:22:07.616');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1g9qoi001bo2unf6y1zt9m', NULL, 'LOGIN', 'user', 'cmr1aaee20055o2bdvc47ysdg', NULL, '::1', '2026-07-01 02:22:07.698');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1g9qpg001do2undu6c9wo4', 'cmr1aaee20055o2bdvc47ysdg', 'SCHEDULE', 'production', NULL, '{"scheduled": 10, "horizonStart": "2026-07-01T02:22:07.707Z"}', '::1', '2026-07-01 02:22:07.733');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1g9qrr001eo2unf43qtoyx', NULL, 'LOGIN', 'user', 'cmr1aaee6005ro2bd327ck6fm', NULL, '::1', '2026-07-01 02:22:07.816');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1g9qu5001fo2unkbxiifik', NULL, 'LOGIN', 'user', 'cmr1aaee30059o2bdrigrxlae', NULL, '::1', '2026-07-01 02:22:07.902');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1g9qwg001go2unh0ri6h4g', NULL, 'LOGIN', 'user', 'cmr1aaee7005to2bdmis6tuwm', NULL, '::1', '2026-07-01 02:22:07.985');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1g9qyo001ho2unrptlf0in', NULL, 'LOGIN', 'user', 'cmr1aaee4005fo2bdfwcy0y9r', NULL, '::1', '2026-07-01 02:22:08.064');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1ggze6001io2ung6jc1tpi', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-07-01 02:27:45.582');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1glpgt001jo2unmumoqdm4', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-07-01 02:31:25.997');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1go0ux001ko2unpxdsa5ey', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-07-01 02:33:14.073');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1go4nz001lo2unuqjpe9tb', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-07-01 02:33:19.007');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1go8hl001mo2untq7fepyc', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-07-01 02:33:23.961');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1gprr3001no2un7kjdal7r', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-07-01 02:34:35.584');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1gpvgj001oo2unofustxsj', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-07-01 02:34:40.388');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1gpz8p001po2unfo31gedp', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-07-01 02:34:45.29');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1gt3i6001qo2ungemwv0i5', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-07-01 02:37:10.782');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1gt7cw001ro2un989olg2i', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-07-01 02:37:15.776');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1gtb5e001so2unlmf69itv', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-07-01 02:37:20.69');
INSERT INTO public."AuditLog" (id, "userId", action, entity, "entityId", meta, ip, "createdAt") VALUES ('cmr1gvqv8001to2unkb4wkclq', NULL, 'LOGIN', 'user', 'cmr1aaedv004to2bdu0n6ha7d', NULL, '::1', '2026-07-01 02:39:14.373');


--
-- Data for Name: Warehouse; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Warehouse" (id, code, name, type, address, "isActive") VALUES ('cmr1aaeer007jo2bdt7ssdux1', 'WH-RAW', 'Gudang Bahan Baku', 'RAW', NULL, true);
INSERT INTO public."Warehouse" (id, code, name, type, address, "isActive") VALUES ('cmr1aaeet007ko2bdauh7gz0r', 'WH-FG', 'Gudang Barang Jadi', 'FINISHED', NULL, true);
INSERT INTO public."Warehouse" (id, code, name, type, address, "isActive") VALUES ('cmr1aaeet007lo2bd2njgd90u', 'WH-QC', 'Area Karantina QC', 'QUARANTINE', NULL, true);


--
-- Data for Name: BinLocation; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Data for Name: Category; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Category" (id, name, kind) VALUES ('cmr1aaeed006go2bddwh73xc3', 'Bahan Baku', 'RAW_MATERIAL');
INSERT INTO public."Category" (id, name, kind) VALUES ('cmr1aaeee006ho2bdcbj19ssb', 'Kemasan', 'PACKAGING');
INSERT INTO public."Category" (id, name, kind) VALUES ('cmr1aaeee006io2bdpwhiip2t', 'Barang Jadi', 'FINISHED_GOOD');


--
-- Data for Name: Uom; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Uom" (id, code, name) VALUES ('cmr1aaeea006ao2bd2qnc006p', 'KG', 'Kilogram');
INSERT INTO public."Uom" (id, code, name) VALUES ('cmr1aaeeb006bo2bduj22cip6', 'GRAM', 'Gram');
INSERT INTO public."Uom" (id, code, name) VALUES ('cmr1aaeeb006co2bdlo9c5yhy', 'LITER', 'Liter');
INSERT INTO public."Uom" (id, code, name) VALUES ('cmr1aaeec006do2bdbzmu16si', 'PCS', 'Pieces');
INSERT INTO public."Uom" (id, code, name) VALUES ('cmr1aaeec006eo2bdjf2nna60', 'BOTOL', 'Botol');
INSERT INTO public."Uom" (id, code, name) VALUES ('cmr1aaeec006fo2bdguc2sds7', 'DUS', 'Dus');


--
-- Data for Name: Product; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Product" (id, sku, name, type, "categoryId", "uomId", "standardCost", "sellingPrice", "minStock", "shelfLifeDays", "isHalal", "isActive", "createdAt") VALUES ('cmr1aaeef006ko2bdl3rcqq1s', 'RM-CABAI', 'Cabai Merah Keriting', 'RAW_MATERIAL', 'cmr1aaeed006go2bddwh73xc3', 'cmr1aaeea006ao2bd2qnc006p', 45000.0000, 0.00, 200.0000, 14, true, true, '2026-06-30 23:34:40.743');
INSERT INTO public."Product" (id, sku, name, type, "categoryId", "uomId", "standardCost", "sellingPrice", "minStock", "shelfLifeDays", "isHalal", "isActive", "createdAt") VALUES ('cmr1aaeeh006mo2bdmvgw64l5', 'RM-BWPUTIH', 'Bawang Putih', 'RAW_MATERIAL', 'cmr1aaeed006go2bddwh73xc3', 'cmr1aaeea006ao2bd2qnc006p', 38000.0000, 0.00, 100.0000, 60, true, true, '2026-06-30 23:34:40.745');
INSERT INTO public."Product" (id, sku, name, type, "categoryId", "uomId", "standardCost", "sellingPrice", "minStock", "shelfLifeDays", "isHalal", "isActive", "createdAt") VALUES ('cmr1aaeeh006oo2bdh0i30px4', 'RM-GULA', 'Gula Pasir', 'RAW_MATERIAL', 'cmr1aaeed006go2bddwh73xc3', 'cmr1aaeea006ao2bd2qnc006p', 15000.0000, 0.00, 150.0000, 365, true, true, '2026-06-30 23:34:40.746');
INSERT INTO public."Product" (id, sku, name, type, "categoryId", "uomId", "standardCost", "sellingPrice", "minStock", "shelfLifeDays", "isHalal", "isActive", "createdAt") VALUES ('cmr1aaeei006qo2bdf8l17c3y', 'RM-GARAM', 'Garam Industri', 'RAW_MATERIAL', 'cmr1aaeed006go2bddwh73xc3', 'cmr1aaeea006ao2bd2qnc006p', 8000.0000, 0.00, 100.0000, 730, true, true, '2026-06-30 23:34:40.746');
INSERT INTO public."Product" (id, sku, name, type, "categoryId", "uomId", "standardCost", "sellingPrice", "minStock", "shelfLifeDays", "isHalal", "isActive", "createdAt") VALUES ('cmr1aaeej006so2bd1h29yb9m', 'RM-CUKA', 'Cuka Makan', 'RAW_MATERIAL', 'cmr1aaeed006go2bddwh73xc3', 'cmr1aaeeb006co2bdlo9c5yhy', 12000.0000, 0.00, 80.0000, 365, true, true, '2026-06-30 23:34:40.747');
INSERT INTO public."Product" (id, sku, name, type, "categoryId", "uomId", "standardCost", "sellingPrice", "minStock", "shelfLifeDays", "isHalal", "isActive", "createdAt") VALUES ('cmr1aaeej006uo2bd8zqjnp21', 'RM-REMPAH', 'Rempah Campuran Rendang', 'RAW_MATERIAL', 'cmr1aaeed006go2bddwh73xc3', 'cmr1aaeea006ao2bd2qnc006p', 85000.0000, 0.00, 50.0000, 180, true, true, '2026-06-30 23:34:40.748');
INSERT INTO public."Product" (id, sku, name, type, "categoryId", "uomId", "standardCost", "sellingPrice", "minStock", "shelfLifeDays", "isHalal", "isActive", "createdAt") VALUES ('cmr1aaeek006wo2bdcxvdoxu6', 'PK-BOTOL340', 'Botol Kaca 340ml', 'PACKAGING', 'cmr1aaeee006ho2bdcbj19ssb', 'cmr1aaeec006do2bdbzmu16si', 2200.0000, 0.00, 5000.0000, NULL, true, true, '2026-06-30 23:34:40.748');
INSERT INTO public."Product" (id, sku, name, type, "categoryId", "uomId", "standardCost", "sellingPrice", "minStock", "shelfLifeDays", "isHalal", "isActive", "createdAt") VALUES ('cmr1aaeek006yo2bd59m6zvqd', 'PK-TUTUP', 'Tutup Botol', 'PACKAGING', 'cmr1aaeee006ho2bdcbj19ssb', 'cmr1aaeec006do2bdbzmu16si', 350.0000, 0.00, 5000.0000, NULL, true, true, '2026-06-30 23:34:40.749');
INSERT INTO public."Product" (id, sku, name, type, "categoryId", "uomId", "standardCost", "sellingPrice", "minStock", "shelfLifeDays", "isHalal", "isActive", "createdAt") VALUES ('cmr1aaeel0070o2bde237q1rh', 'PK-LABEL-SB', 'Label Sambal Bawang', 'PACKAGING', 'cmr1aaeee006ho2bdcbj19ssb', 'cmr1aaeec006do2bdbzmu16si', 500.0000, 0.00, 5000.0000, NULL, true, true, '2026-06-30 23:34:40.749');
INSERT INTO public."Product" (id, sku, name, type, "categoryId", "uomId", "standardCost", "sellingPrice", "minStock", "shelfLifeDays", "isHalal", "isActive", "createdAt") VALUES ('cmr1aaeel0072o2bdjwzj4rf3', 'PK-DUS', 'Dus Karton isi 24', 'PACKAGING', 'cmr1aaeee006ho2bdcbj19ssb', 'cmr1aaeec006do2bdbzmu16si', 4500.0000, 0.00, 500.0000, NULL, true, true, '2026-06-30 23:34:40.75');
INSERT INTO public."Product" (id, sku, name, type, "categoryId", "uomId", "standardCost", "sellingPrice", "minStock", "shelfLifeDays", "isHalal", "isActive", "createdAt") VALUES ('cmr1aaeem0076o2bdtd7jc6eh', 'FG-SAUSTOMAT', 'Saus Tomat KOKITA 340ml', 'FINISHED_GOOD', 'cmr1aaeee006io2bdpwhiip2t', 'cmr1aaeec006eo2bdjf2nna60', 0.0000, 15000.00, 0.0000, 365, true, true, '2026-06-30 23:34:40.751');
INSERT INTO public."Product" (id, sku, name, type, "categoryId", "uomId", "standardCost", "sellingPrice", "minStock", "shelfLifeDays", "isHalal", "isActive", "createdAt") VALUES ('cmr1aaeen0078o2bdyyzfkapz', 'FG-BUMBURDG', 'Bumbu Inti Rendang KOKITA', 'FINISHED_GOOD', 'cmr1aaeee006io2bdpwhiip2t', 'cmr1aaeec006do2bdbzmu16si', 0.0000, 22000.00, 0.0000, 270, true, true, '2026-06-30 23:34:40.751');
INSERT INTO public."Product" (id, sku, name, type, "categoryId", "uomId", "standardCost", "sellingPrice", "minStock", "shelfLifeDays", "isHalal", "isActive", "createdAt") VALUES ('cmr1aaeem0074o2bd83fcsf58', 'FG-SAMBAL340', 'Sambal Bawang KOKITA 340ml', 'FINISHED_GOOD', 'cmr1aaeee006io2bdpwhiip2t', 'cmr1aaeec006eo2bdjf2nna60', 13047.0000, 18500.00, 0.0000, 365, true, true, '2026-06-30 23:34:40.75');


--
-- Data for Name: Bom; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Bom" (id, code, "productId", version, "outputQty", "laborCost", "overheadCost", "isActive", note, "createdAt") VALUES ('cmr1aaeen007ao2bdfaktadp1', 'BOM-SAMBAL340-1.0', 'cmr1aaeem0074o2bd83fcsf58', '1.0', 100.0000, 120000.0000, 85000.0000, true, 'Resep produksi massal sambal bawang', '2026-06-30 23:34:40.752');
INSERT INTO public."Bom" (id, code, "productId", version, "outputQty", "laborCost", "overheadCost", "isActive", note, "createdAt") VALUES ('cmr1cg08p000bo2ti5dl48dya', 'BOM-SAUS-1.0', 'cmr1aaeem0076o2bdtd7jc6eh', '1.0', 100.0000, 90000.0000, 60000.0000, true, NULL, '2026-07-01 00:35:01.561');


--
-- Data for Name: BomLine; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."BomLine" (id, "bomId", "productId", qty, "scrapRate") VALUES ('cmr1aaeen007co2bd1r6e88pt', 'cmr1aaeen007ao2bdfaktadp1', 'cmr1aaeef006ko2bdl3rcqq1s', 12.0000, 5.00);
INSERT INTO public."BomLine" (id, "bomId", "productId", qty, "scrapRate") VALUES ('cmr1aaeen007do2bdq9gc2zlf', 'cmr1aaeen007ao2bdfaktadp1', 'cmr1aaeeh006mo2bdmvgw64l5', 5.0000, 3.00);
INSERT INTO public."BomLine" (id, "bomId", "productId", qty, "scrapRate") VALUES ('cmr1aaeen007eo2bdo2flxmj4', 'cmr1aaeen007ao2bdfaktadp1', 'cmr1aaeei006qo2bdf8l17c3y', 1.0000, 0.00);
INSERT INTO public."BomLine" (id, "bomId", "productId", qty, "scrapRate") VALUES ('cmr1aaeen007fo2bd5fsxpkwm', 'cmr1aaeen007ao2bdfaktadp1', 'cmr1aaeej006so2bd1h29yb9m', 2.0000, 0.00);
INSERT INTO public."BomLine" (id, "bomId", "productId", qty, "scrapRate") VALUES ('cmr1aaeen007go2bd341s1sqf', 'cmr1aaeen007ao2bdfaktadp1', 'cmr1aaeek006wo2bdcxvdoxu6', 100.0000, 0.00);
INSERT INTO public."BomLine" (id, "bomId", "productId", qty, "scrapRate") VALUES ('cmr1aaeen007ho2bd147bdtdm', 'cmr1aaeen007ao2bdfaktadp1', 'cmr1aaeek006yo2bd59m6zvqd', 100.0000, 0.00);
INSERT INTO public."BomLine" (id, "bomId", "productId", qty, "scrapRate") VALUES ('cmr1aaeen007io2bdj58xxhwl', 'cmr1aaeen007ao2bdfaktadp1', 'cmr1aaeel0070o2bde237q1rh', 100.0000, 0.00);
INSERT INTO public."BomLine" (id, "bomId", "productId", qty, "scrapRate") VALUES ('cmr1cg08p000do2tieop9a5v7', 'cmr1cg08p000bo2ti5dl48dya', 'cmr1aaeef006ko2bdl3rcqq1s', 4.0000, 5.00);
INSERT INTO public."BomLine" (id, "bomId", "productId", qty, "scrapRate") VALUES ('cmr1cg08p000eo2tiaob81uzs', 'cmr1cg08p000bo2ti5dl48dya', 'cmr1aaeeh006oo2bdh0i30px4', 6.0000, 0.00);


--
-- Data for Name: PriceTier; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."PriceTier" (id, code, name, discount) VALUES ('cmr1aaef8008po2bdv26vciep', 'GROSIR', 'Distributor Grosir', 12.00);
INSERT INTO public."PriceTier" (id, code, name, discount) VALUES ('cmr1aaef9008qo2bd1nhiurgc', 'HORECA', 'HORECA', 6.00);
INSERT INTO public."PriceTier" (id, code, name, discount) VALUES ('cmr1aaefa008ro2bdm5vks2yk', 'RETAIL', 'Ritel', 0.00);


--
-- Data for Name: Customer; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Customer" (id, code, name, channel, "contactName", phone, email, address, "priceTierId", "creditLimit", "isActive") VALUES ('cmr1aaefa008to2bdg3zxp4x4', 'CUST-001', 'PT Distributor Maju Bersama', 'DISTRIBUTOR', 'Pak Joko', '0822000111', NULL, NULL, 'cmr1aaef8008po2bdv26vciep', 200000000.00, true);
INSERT INTO public."Customer" (id, code, name, channel, "contactName", phone, email, address, "priceTierId", "creditLimit", "isActive") VALUES ('cmr1aaefc008uo2bdvol5roju', 'CUST-002', 'Resto Padang Sederhana', 'HORECA', 'Uda Rizal', '0822000222', NULL, NULL, NULL, 0.00, true);
INSERT INTO public."Customer" (id, code, name, channel, "contactName", phone, email, address, "priceTierId", "creditLimit", "isActive") VALUES ('cmr1aaefd008vo2bd4hqwkbd8', 'CUST-003', 'Toko Ritel Berkah', 'RETAIL', 'Bu Wati', '0822000333', NULL, NULL, NULL, 0.00, true);


--
-- Data for Name: Complaint; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Complaint" (id, number, "customerId", subject, "batchNo", severity, status, "createdAt") VALUES ('cmr1cg0c4001vo2tib4d8barw', 'CMP-2026-000001', 'cmr1aaefa008to2bdg3zxp4x4', 'Botol penyok', 'WO-SAMBAL-001', 'MEDIUM', 'OPEN', '2026-07-01 00:35:01.685');


--
-- Data for Name: ComplianceDoc; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."ComplianceDoc" (id, code, name, category, issuer, number, "issuedAt", "expiresAt", "fileUrl", status, "createdAt") VALUES ('cmr1aaefg0090o2bdrs9fu0jo', 'HALAL-001', 'Sertifikat Halal MUI', 'HALAL', 'BPJPH', 'ID00410000123', NULL, '2026-08-14 23:34:40.757', NULL, 'EXPIRING', '2026-06-30 23:34:40.78');
INSERT INTO public."ComplianceDoc" (id, code, name, category, issuer, number, "issuedAt", "expiresAt", "fileUrl", status, "createdAt") VALUES ('cmr1aaefg0091o2bdu17j5mnl', 'BPOM-001', 'Izin Edar BPOM MD', 'BPOM', 'BPOM RI', 'MD 543210001', NULL, '2027-08-04 23:34:40.757', NULL, 'VALID', '2026-06-30 23:34:40.78');
INSERT INTO public."ComplianceDoc" (id, code, name, category, issuer, number, "issuedAt", "expiresAt", "fileUrl", status, "createdAt") VALUES ('cmr1aaefg0092o2bd7uwwtr53', 'ISO-001', 'ISO 22000:2018 FSMS', 'ISO', 'SGS', 'ISO-22000-998', NULL, '2027-01-26 23:34:40.757', NULL, 'VALID', '2026-06-30 23:34:40.78');
INSERT INTO public."ComplianceDoc" (id, code, name, category, issuer, number, "issuedAt", "expiresAt", "fileUrl", status, "createdAt") VALUES ('cmr1aaefg0093o2bdae0vydu6', 'HACCP-001', 'Sertifikat HACCP', 'HACCP', 'SGS', 'HACCP-771', NULL, '2026-07-20 23:34:40.757', NULL, 'EXPIRING', '2026-06-30 23:34:40.78');


--
-- Data for Name: CrmContact; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Data for Name: CrmInteraction; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Data for Name: Forecast; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Forecast" (id, "productId", period, qty, method, "createdAt") VALUES ('cmr1etq4f000go2mvw1zl3ubg', 'cmr1aaeem0076o2bdtd7jc6eh', '2026-08', 3000.0000, 'MANUAL', '2026-07-01 01:41:40.864');
INSERT INTO public."Forecast" (id, "productId", period, qty, method, "createdAt") VALUES ('cmr1etq4p000ko2mvxngnj3ga', 'cmr1aaeen0078o2bdyyzfkapz', '2026-08', 1500.0000, 'MANUAL', '2026-07-01 01:41:40.873');
INSERT INTO public."Forecast" (id, "productId", period, qty, method, "createdAt") VALUES ('cmr1etq4r000oo2mvdbqsl74p', 'cmr1aaeem0074o2bd83fcsf58', '2026-08', 5000.0000, 'MANUAL', '2026-07-01 01:41:40.875');
INSERT INTO public."Forecast" (id, "productId", period, qty, method, "createdAt") VALUES ('cmr1euj940002o2tmdw4c9n6e', 'cmr1aaeem0076o2bdtd7jc6eh', '2026-09', 17.0000, 'MOVING_AVG', '2026-07-01 01:42:18.617');
INSERT INTO public."Forecast" (id, "productId", period, qty, method, "createdAt") VALUES ('cmr1euj950004o2tm408bm5wv', 'cmr1aaeen0078o2bdyyzfkapz', '2026-09', 0.0000, 'MOVING_AVG', '2026-07-01 01:42:18.618');
INSERT INTO public."Forecast" (id, "productId", period, qty, method, "createdAt") VALUES ('cmr1euj960006o2tmv78hg0t8', 'cmr1aaeem0074o2bd83fcsf58', '2026-09', 0.0000, 'MOVING_AVG', '2026-07-01 01:42:18.618');
INSERT INTO public."Forecast" (id, "productId", period, qty, method, "createdAt") VALUES ('cmr1ewcih0023o2tmzr8bhmib', 'cmr1aaeem0076o2bdtd7jc6eh', '2026-10', 17.0000, 'MOVING_AVG', '2026-07-01 01:43:43.193');
INSERT INTO public."Forecast" (id, "productId", period, qty, method, "createdAt") VALUES ('cmr1ewcii0025o2tmiz0h6qkn', 'cmr1aaeen0078o2bdyyzfkapz', '2026-10', 0.0000, 'MOVING_AVG', '2026-07-01 01:43:43.195');
INSERT INTO public."Forecast" (id, "productId", period, qty, method, "createdAt") VALUES ('cmr1ewcij0027o2tmz106ggi1', 'cmr1aaeem0074o2bd83fcsf58', '2026-10', 0.0000, 'MOVING_AVG', '2026-07-01 01:43:43.196');
INSERT INTO public."Forecast" (id, "productId", period, qty, method, "createdAt") VALUES ('cmr1fckpz0002o2unr3a14wt1', 'cmr1aaeem0076o2bdtd7jc6eh', '2027-01', 17.0000, 'MOVING_AVG', '2026-07-01 01:56:20.327');
INSERT INTO public."Forecast" (id, "productId", period, qty, method, "createdAt") VALUES ('cmr1fckq30004o2unv5tgzjvh', 'cmr1aaeen0078o2bdyyzfkapz', '2027-01', 0.0000, 'MOVING_AVG', '2026-07-01 01:56:20.331');
INSERT INTO public."Forecast" (id, "productId", period, qty, method, "createdAt") VALUES ('cmr1fckq40006o2unuk87w8ln', 'cmr1aaeem0074o2bd83fcsf58', '2027-01', 0.0000, 'MOVING_AVG', '2026-07-01 01:56:20.332');


--
-- Data for Name: Formulation; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Formulation" (id, code, name, version, status, "targetYield", "estimatedHpp", note, "createdAt") VALUES ('cmr1aaefy009uo2bdl2hrjenr', 'RND-SAUSTOMAT-0.3', 'Saus Tomat Pedas (varian baru)', '0.3', 'TESTING', 100.0000, 9800.0000, NULL, '2026-06-30 23:34:40.798');


--
-- Data for Name: FormulationLine; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."FormulationLine" (id, "formulationId", "productId", qty) VALUES ('cmr1aaefy009wo2bdxmwqigtj', 'cmr1aaefy009uo2bdl2hrjenr', 'cmr1aaeef006ko2bdl3rcqq1s', 4.0000);
INSERT INTO public."FormulationLine" (id, "formulationId", "productId", qty) VALUES ('cmr1aaefy009xo2bdqd5qmr13', 'cmr1aaefy009uo2bdl2hrjenr', 'cmr1aaeeh006oo2bdh0i30px4', 6.0000);
INSERT INTO public."FormulationLine" (id, "formulationId", "productId", qty) VALUES ('cmr1aaefy009yo2bdin0upcmv', 'cmr1aaefy009uo2bdl2hrjenr', 'cmr1aaeei006qo2bdf8l17c3y', 1.0000);


--
-- Data for Name: Vehicle; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Vehicle" (id, plate, model, "capacityKg", status) VALUES ('cmr1aaefh0094o2bdentxtmwd', 'B 9012 KOK', 'Hino Dutra Box', 3000.00, 'AVAILABLE');
INSERT INTO public."Vehicle" (id, plate, model, "capacityKg", status) VALUES ('cmr1aaefj0095o2bdq2myyfdy', 'B 9034 KOK', 'Mitsubishi Colt', 1500.00, 'ON_ROUTE');


--
-- Data for Name: FuelLog; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Data for Name: Supplier; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Supplier" (id, code, name, "contactName", phone, email, address, rating, "isActive") VALUES ('cmr1aaef5008mo2bdfputdg1b', 'SUP-001', 'PT Cabai Nusantara', 'Budi', '0811000111', NULL, NULL, 4.50, true);
INSERT INTO public."Supplier" (id, code, name, "contactName", phone, email, address, rating, "isActive") VALUES ('cmr1aaef7008no2bdgcaxzhb5', 'SUP-002', 'CV Rempah Jaya', 'Sari', '0811000222', NULL, NULL, 4.20, true);
INSERT INTO public."Supplier" (id, code, name, "contactName", phone, email, address, rating, "isActive") VALUES ('cmr1aaef7008oo2bdaz2zb0w1', 'SUP-003', 'PT Kemasan Prima', 'Andi', '0811000333', NULL, NULL, 4.80, true);


--
-- Data for Name: PurchaseOrder; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Data for Name: GoodsReceipt; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Data for Name: GoodsReceiptLine; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Data for Name: Holiday; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Holiday" (id, date, name) VALUES ('cmr1fbtac000bo2u1depkqxxe', '2026-08-17', 'HUT Kemerdekaan RI');
INSERT INTO public."Holiday" (id, date, name) VALUES ('cmr1fbtag000co2u1gjyeikp5', '2026-12-25', 'Hari Natal');


--
-- Data for Name: SalesOrder; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."SalesOrder" (id, number, "customerId", status, "orderDate", "taxRate", subtotal, discount, "taxAmount", total, note, "createdAt") VALUES ('cmr1aaefv009ro2bdzqt9c5sh', 'SO-2026-000001', 'cmr1aaefa008to2bdg3zxp4x4', 'CONFIRMED', '2026-06-30 23:34:40.795', 11.00, 45000000.00, 0.00, 4950000.00, 49950000.00, NULL, '2026-06-30 23:34:40.795');
INSERT INTO public."SalesOrder" (id, number, "customerId", status, "orderDate", "taxRate", subtotal, discount, "taxAmount", total, note, "createdAt") VALUES ('cmr1aucrs000zo26amlydwna3', 'SO-2026-000002', 'cmr1aaefa008to2bdg3zxp4x4', 'INVOICED', '2026-06-30 23:50:11.752', 11.00, 925000.00, 0.00, 101750.00, 1026750.00, NULL, '2026-06-30 23:50:11.752');
INSERT INTO public."SalesOrder" (id, number, "customerId", status, "orderDate", "taxRate", subtotal, discount, "taxAmount", total, note, "createdAt") VALUES ('cmr1cg07l0003o2tiepo78xti', 'SO-2026-000003', 'cmr1aaefa008to2bdg3zxp4x4', 'CONFIRMED', '2026-07-01 00:35:01.522', 11.00, 220000.00, 0.00, 24200.00, 244200.00, NULL, '2026-07-01 00:35:01.522');
INSERT INTO public."SalesOrder" (id, number, "customerId", status, "orderDate", "taxRate", subtotal, discount, "taxAmount", total, note, "createdAt") VALUES ('cmr1cg09f000qo2ti6nmjknh9', 'SO-2026-000004', 'cmr1aaefa008to2bdg3zxp4x4', 'DRAFT', '2026-07-01 00:35:01.588', 11.00, 1500000.00, 0.00, 165000.00, 1665000.00, 'Dari quotation QUO-2026-000001', '2026-07-01 00:35:01.588');


--
-- Data for Name: Invoice; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Invoice" (id, number, type, "customerId", "soId", status, "issueDate", "dueDate", subtotal, "taxRate", "taxAmount", total, "paidAmount", "efakturNo", "vaNumber", "createdAt", "flipBillId", "flipLinkUrl") VALUES ('cmr1aaefr009no2bdosycwff9', 'INV-2026-000001', 'AR', 'cmr1aaefa008to2bdg3zxp4x4', NULL, 'PARTIAL', '2026-06-30 23:34:40.792', '2026-07-20 23:34:40.757', 45000000.00, 11.00, 4950000.00, 49950000.00, 20000000.00, NULL, '8808123456789012', '2026-06-30 23:34:40.792', NULL, NULL);
INSERT INTO public."Invoice" (id, number, type, "customerId", "soId", status, "issueDate", "dueDate", subtotal, "taxRate", "taxAmount", total, "paidAmount", "efakturNo", "vaNumber", "createdAt", "flipBillId", "flipLinkUrl") VALUES ('cmr1aucsd001do26aobl4jgju', 'INV-2026-000002', 'AR', 'cmr1aaefa008to2bdg3zxp4x4', 'cmr1aucrs000zo26amlydwna3', 'PAID', '2026-06-30 23:50:11.774', '2026-07-30 23:50:11.773', 925000.00, 11.00, 101750.00, 1026750.00, 1026750.00, NULL, '88082863411773', '2026-06-30 23:50:11.774', NULL, NULL);


--
-- Data for Name: JournalEntry; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."JournalEntry" (id, number, date, memo, "refType", "refId", posted, "createdAt") VALUES ('cmr1aaefm0099o2bdo1arll1j', 'JE-OPEN', '2026-06-30 23:34:40.786', 'Saldo awal modal', NULL, NULL, true, '2026-06-30 23:34:40.786');
INSERT INTO public."JournalEntry" (id, number, date, memo, "refType", "refId", posted, "createdAt") VALUES ('cmr1aaefp009do2bdiqu2ninl', 'JE-SALE-1', '2026-06-30 23:34:40.789', 'Penjualan ke Distributor Maju', NULL, NULL, true, '2026-06-30 23:34:40.789');
INSERT INTO public."JournalEntry" (id, number, date, memo, "refType", "refId", posted, "createdAt") VALUES ('cmr1aaefq009io2bdko1y4qd8', 'JE-COGS-1', '2026-06-30 23:34:40.791', 'HPP penjualan', NULL, NULL, true, '2026-06-30 23:34:40.791');
INSERT INTO public."JournalEntry" (id, number, date, memo, "refType", "refId", posted, "createdAt") VALUES ('cmr1aucqs000po26a5xpbswfu', 'JE-2026-000001', '2026-06-30 23:50:11.716', 'Produksi WO-2026-000002 — Sambal Bawang KOKITA 340ml', 'WORK_ORDER', 'cmr1aucpo0003o26as41capuj', true, '2026-06-30 23:50:11.717');
INSERT INTO public."JournalEntry" (id, number, date, memo, "refType", "refId", posted, "createdAt") VALUES ('cmr1aucsh001fo26alcxzv1hr', 'JE-2026-000002', '2026-06-30 23:50:11.777', 'Faktur penjualan INV-2026-000002', 'INVOICE', 'cmr1aucsd001do26aobl4jgju', true, '2026-06-30 23:50:11.778');
INSERT INTO public."JournalEntry" (id, number, date, memo, "refType", "refId", posted, "createdAt") VALUES ('cmr1aucsu001qo26aes7qgept', 'JE-2026-000003', '2026-06-30 23:50:11.79', 'Penerimaan pembayaran PAY-2026-000002', 'PAYMENT', 'cmr1aucsd001do26aobl4jgju', true, '2026-06-30 23:50:11.79');
INSERT INTO public."JournalEntry" (id, number, date, memo, "refType", "refId", posted, "createdAt") VALUES ('cmr1cg0au0016o2tiqffivply', 'JE-2026-000004', '2026-07-01 00:35:01.637', 'Rekonsiliasi stok opname OPN-2026-000002', 'OPNAME', 'cmr1cg0ab0010o2tiw45vn0yl', true, '2026-07-01 00:35:01.638');
INSERT INTO public."JournalEntry" (id, number, date, memo, "refType", "refId", posted, "createdAt") VALUES ('cmr1cg0bf001mo2ti0kfvmtt4', 'JE-2026-000005', '2026-07-01 00:35:01.659', 'Payroll 2026-06', 'PAYROLL', '2026-06', true, '2026-07-01 00:35:01.659');
INSERT INTO public."JournalEntry" (id, number, date, memo, "refType", "refId", posted, "createdAt") VALUES ('cmr1eujc8001so2tmas52c0s5', 'JE-2026-000006', '2026-07-01 01:42:18.727', 'Produksi WO-2026-000003 — Sambal Bawang KOKITA 340ml', 'WORK_ORDER', 'cmr1euj9w000lo2tmramsoxhl', true, '2026-07-01 01:42:18.728');


--
-- Data for Name: JournalLine; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1aaefm009bo2bdwqis99vs', 'cmr1aaefm0099o2bdo1arll1j', 'cmr1aaee8005xo2bd30pkfik7', 500000000.00, 0.00, NULL);
INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1aaefm009co2bd34c46qps', 'cmr1aaefm0099o2bdo1arll1j', 'cmr1aaee80064o2bd6953qr5t', 0.00, 500000000.00, NULL);
INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1aaefp009fo2bd9zxfy786', 'cmr1aaefp009do2bdiqu2ninl', 'cmr1aaee8005yo2bdmfjp5kho', 49950000.00, 0.00, NULL);
INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1aaefp009go2bd4ry4aabt', 'cmr1aaefp009do2bdiqu2ninl', 'cmr1aaee80065o2bdumikqc3s', 0.00, 45000000.00, NULL);
INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1aaefp009ho2bdpal6nde1', 'cmr1aaefp009do2bdiqu2ninl', 'cmr1aaee80063o2bdgk9ofaqj', 0.00, 4950000.00, NULL);
INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1aaefq009ko2bdnohq2nao', 'cmr1aaefq009io2bdko1y4qd8', 'cmr1aaee80066o2bd2veqdlu0', 26880000.00, 0.00, NULL);
INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1aaefq009lo2bdwhcb0om0', 'cmr1aaefq009io2bdko1y4qd8', 'cmr1aaee80060o2bd0pvo9fkh', 0.00, 26880000.00, NULL);
INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1aucqt000ro26ax2ixa3pk', 'cmr1aucqs000po26a5xpbswfu', 'cmr1aaee80060o2bd0pvo9fkh', 1304700.00, 0.00, 'Persediaan Barang Jadi');
INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1aucqt000so26aaqwko4d0', 'cmr1aucqs000po26a5xpbswfu', 'cmr1aaee8005zo2bd33zjcgw8', 0.00, 1099700.00, 'Pemakaian Bahan Baku');
INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1aucqt000to26auqqlwv3k', 'cmr1aucqs000po26a5xpbswfu', 'cmr1aaee80067o2bdvg4y9zwn', 0.00, 120000.00, 'Biaya Tenaga Kerja Langsung');
INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1aucqt000uo26atrr4mulb', 'cmr1aucqs000po26a5xpbswfu', 'cmr1aaee80068o2bd10u9ufua', 0.00, 85000.00, 'Overhead Pabrik');
INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1aucsh001ho26a0vsmlwok', 'cmr1aucsh001fo26alcxzv1hr', 'cmr1aaee8005yo2bdmfjp5kho', 1026750.00, 0.00, 'Piutang Usaha');
INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1aucsh001io26a35pphbit', 'cmr1aucsh001fo26alcxzv1hr', 'cmr1aaee80065o2bdumikqc3s', 0.00, 925000.00, 'Pendapatan Penjualan');
INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1aucsh001jo26azbig5sgt', 'cmr1aucsh001fo26alcxzv1hr', 'cmr1aaee80063o2bdgk9ofaqj', 0.00, 101750.00, 'PPN Keluaran');
INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1aucsu001so26alwagpxq7', 'cmr1aucsu001qo26aes7qgept', 'cmr1aaee8005xo2bd30pkfik7', 1026750.00, 0.00, 'Kas/Bank');
INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1aucsu001to26axoddwrk1', 'cmr1aucsu001qo26aes7qgept', 'cmr1aaee8005yo2bdmfjp5kho', 0.00, 1026750.00, 'Piutang Usaha');
INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1cg0au0018o2tigpcnegkj', 'cmr1cg0au0016o2tiqffivply', 'cmr1aaee80069o2bdfqsy6ini', 1683000.00, 0.00, 'Selisih kurang Cabai Merah Keriting');
INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1cg0au0019o2tifoxn7u24', 'cmr1cg0au0016o2tiqffivply', 'cmr1aaee8005zo2bd33zjcgw8', 0.00, 1683000.00, 'Selisih opname Cabai Merah Keriting');
INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1cg0bf001oo2tiduoko8bs', 'cmr1cg0bf001mo2ti0kfvmtt4', 'cmr1aaee80067o2bdvg4y9zwn', 8316000.00, 0.00, 'Gaji Tenaga Kerja Langsung');
INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1cg0bf001po2ti3nhnrzps', 'cmr1cg0bf001mo2ti0kfvmtt4', 'cmr1aaee80069o2bdfqsy6ini', 3762000.00, 0.00, 'Gaji tidak langsung');
INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1cg0bf001qo2tiouwdcxrl', 'cmr1cg0bf001mo2ti0kfvmtt4', 'cmr1aaee8005xo2bd30pkfik7', 0.00, 12078000.00, 'Pembayaran gaji 2026-06');
INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1eujc8001uo2tm4av0jr7b', 'cmr1eujc8001so2tmas52c0s5', 'cmr1aaee80060o2bd0pvo9fkh', 2609400.00, 0.00, 'Persediaan Barang Jadi');
INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1eujc8001vo2tmw047ouph', 'cmr1eujc8001so2tmas52c0s5', 'cmr1aaee8005zo2bd33zjcgw8', 0.00, 2199400.00, 'Pemakaian Bahan Baku');
INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1eujc8001wo2tm8dc1mbna', 'cmr1eujc8001so2tmas52c0s5', 'cmr1aaee80067o2bdvg4y9zwn', 0.00, 240000.00, 'Biaya Tenaga Kerja Langsung');
INSERT INTO public."JournalLine" (id, "journalId", "accountId", debit, credit, memo) VALUES ('cmr1eujc8001xo2tm7ofzvnl6', 'cmr1eujc8001so2tmas52c0s5', 'cmr1aaee80068o2bd10u9ufua', 0.00, 170000.00, 'Overhead Pabrik');


--
-- Data for Name: Machine; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Machine" (id, code, name, area, status, oee) VALUES ('cmr1aaefd008wo2bdxolgnazq', 'MX-01', 'Mixer Industri 500L', 'Lantai Produksi', 'RUNNING', 87.50);
INSERT INTO public."Machine" (id, code, name, area, status, oee) VALUES ('cmr1aaeff008xo2bd9uqge2sp', 'GL-01', 'Mesin Giling Cabai', 'Lantai Produksi', 'RUNNING', 91.20);
INSERT INTO public."Machine" (id, code, name, area, status, oee) VALUES ('cmr1aaeff008yo2bduhw8z21m', 'FL-01', 'Mesin Filling Botol', 'Lantai Produksi', 'MAINTENANCE', 78.30);
INSERT INTO public."Machine" (id, code, name, area, status, oee) VALUES ('cmr1aaeff008zo2bduesfyawl', 'AC-01', 'Autoclave Sterilisasi', 'Lantai Produksi', 'RUNNING', 94.00);


--
-- Data for Name: MaintenanceOrder; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Data for Name: WorkOrder; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."WorkOrder" (id, number, "bomId", "productId", "plannedQty", "producedQty", "scrapQty", status, "batchNo", "scheduledAt", "materialCost", "totalCost", "unitCost", "createdAt", "materialsIssued") VALUES ('cmr1ascw00005o2fav11lbf5a', 'WO-2026-000001', 'cmr1aaeen007ao2bdfaktadp1', 'cmr1aaeem0074o2bd83fcsf58', 100.0000, 0.0000, 0.0000, 'PLANNED', NULL, NULL, 0.0000, 0.0000, 0.0000, '2026-06-30 23:48:38.592', false);
INSERT INTO public."WorkOrder" (id, number, "bomId", "productId", "plannedQty", "producedQty", "scrapQty", status, "batchNo", "scheduledAt", "materialCost", "totalCost", "unitCost", "createdAt", "materialsIssued") VALUES ('cmr1aucpo0003o26as41capuj', 'WO-2026-000002', 'cmr1aaeen007ao2bdfaktadp1', 'cmr1aaeem0074o2bd83fcsf58', 100.0000, 100.0000, 2.0000, 'DONE', 'WO-WO-2026-000002', NULL, 1099700.0000, 1304700.0000, 13047.0000, '2026-06-30 23:50:11.676', false);
INSERT INTO public."WorkOrder" (id, number, "bomId", "productId", "plannedQty", "producedQty", "scrapQty", status, "batchNo", "scheduledAt", "materialCost", "totalCost", "unitCost", "createdAt", "materialsIssued") VALUES ('cmr1euj9w000lo2tmramsoxhl', 'WO-2026-000003', 'cmr1aaeen007ao2bdfaktadp1', 'cmr1aaeem0074o2bd83fcsf58', 200.0000, 200.0000, 3.0000, 'DONE', 'WO-WO-2026-000003', '2026-09-05 00:00:00', 2199400.0000, 2609400.0000, 13047.0000, '2026-07-01 01:42:18.645', true);
INSERT INTO public."WorkOrder" (id, number, "bomId", "productId", "plannedQty", "producedQty", "scrapQty", status, "batchNo", "scheduledAt", "materialCost", "totalCost", "unitCost", "createdAt", "materialsIssued") VALUES ('cmr1ewcj2002mo2tmnyn34yd3', 'WO-2026-000004', 'cmr1aaeen007ao2bdfaktadp1', 'cmr1aaeem0074o2bd83fcsf58', 300.0000, 0.0000, 0.0000, 'PLANNED', NULL, '2026-10-10 00:00:00', 0.0000, 0.0000, 0.0000, '2026-07-01 01:43:43.215', false);
INSERT INTO public."WorkOrder" (id, number, "bomId", "productId", "plannedQty", "producedQty", "scrapQty", status, "batchNo", "scheduledAt", "materialCost", "totalCost", "unitCost", "createdAt", "materialsIssued") VALUES ('cmr1fckr8000po2una9pgrdwx', 'WO-2026-000005', 'cmr1aaeen007ao2bdfaktadp1', 'cmr1aaeem0074o2bd83fcsf58', 500.0000, 0.0000, 0.0000, 'PLANNED', NULL, '2027-01-04 00:00:00', 0.0000, 0.0000, 0.0000, '2026-07-01 01:56:20.372', false);
INSERT INTO public."WorkOrder" (id, number, "bomId", "productId", "plannedQty", "producedQty", "scrapQty", status, "batchNo", "scheduledAt", "materialCost", "totalCost", "unitCost", "createdAt", "materialsIssued") VALUES ('cmr1fckri000yo2unovtki5z0', 'WO-2026-000006', 'cmr1cg08p000bo2ti5dl48dya', 'cmr1aaeem0076o2bdtd7jc6eh', 500.0000, 0.0000, 0.0000, 'PLANNED', NULL, '2027-01-04 00:00:00', 0.0000, 0.0000, 0.0000, '2026-07-01 01:56:20.382', false);


--
-- Data for Name: MaterialIssue; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."MaterialIssue" (id, number, "woId", "totalCost", "issuedBy", "createdAt") VALUES ('cmr1eujbk001ao2tm1zkj9430', 'MI-2026-000001', 'cmr1euj9w000lo2tmramsoxhl', 2199400.0000, 'admin', '2026-07-01 01:42:18.704');


--
-- Data for Name: MaterialIssueLine; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."MaterialIssueLine" (id, "issueId", "productId", "batchNo", qty, "unitCost") VALUES ('cmr1eujbk001co2tmkoxkwbcn', 'cmr1eujbk001ao2tm1zkj9430', 'cmr1aaeef006ko2bdl3rcqq1s', 'CABAI-2606A', 25.2000, 45000.0000);
INSERT INTO public."MaterialIssueLine" (id, "issueId", "productId", "batchNo", qty, "unitCost") VALUES ('cmr1eujbk001do2tmub1o7bih', 'cmr1eujbk001ao2tm1zkj9430', 'cmr1aaeeh006mo2bdmvgw64l5', 'BWP-2606A', 10.3000, 38000.0000);
INSERT INTO public."MaterialIssueLine" (id, "issueId", "productId", "batchNo", qty, "unitCost") VALUES ('cmr1eujbk001eo2tmjr5436ft', 'cmr1eujbk001ao2tm1zkj9430', 'cmr1aaeei006qo2bdf8l17c3y', 'GRM-2606A', 2.0000, 8000.0000);
INSERT INTO public."MaterialIssueLine" (id, "issueId", "productId", "batchNo", qty, "unitCost") VALUES ('cmr1eujbk001fo2tm6lx4zyc5', 'cmr1eujbk001ao2tm1zkj9430', 'cmr1aaeej006so2bd1h29yb9m', 'CUKA-2606A', 4.0000, 12000.0000);
INSERT INTO public."MaterialIssueLine" (id, "issueId", "productId", "batchNo", qty, "unitCost") VALUES ('cmr1eujbk001go2tmmn9lw07g', 'cmr1eujbk001ao2tm1zkj9430', 'cmr1aaeek006wo2bdcxvdoxu6', 'BTL-2606A', 200.0000, 2200.0000);
INSERT INTO public."MaterialIssueLine" (id, "issueId", "productId", "batchNo", qty, "unitCost") VALUES ('cmr1eujbk001ho2tmddabbb41', 'cmr1eujbk001ao2tm1zkj9430', 'cmr1aaeek006yo2bd59m6zvqd', 'TTP-2606A', 200.0000, 350.0000);
INSERT INTO public."MaterialIssueLine" (id, "issueId", "productId", "batchNo", qty, "unitCost") VALUES ('cmr1eujbk001io2tmee4raji8', 'cmr1eujbk001ao2tm1zkj9430', 'cmr1aaeel0070o2bde237q1rh', 'LBL-2606A', 200.0000, 500.0000);


--
-- Data for Name: MpsEntry; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."MpsEntry" (id, "productId", period, "plannedQty", source, status, "woGenerated", "scheduledAt", "createdAt") VALUES ('cmr1etq4l000io2mvf3un36rj', 'cmr1aaeem0076o2bdtd7jc6eh', '2026-08', 3000.0000, 'FORECAST', 'DRAFT', false, '2026-07-31 17:00:00', '2026-07-01 01:41:40.87');
INSERT INTO public."MpsEntry" (id, "productId", period, "plannedQty", source, status, "woGenerated", "scheduledAt", "createdAt") VALUES ('cmr1etq4q000mo2mva7ho210o', 'cmr1aaeen0078o2bdyyzfkapz', '2026-08', 1500.0000, 'FORECAST', 'DRAFT', false, '2026-07-31 17:00:00', '2026-07-01 01:41:40.874');
INSERT INTO public."MpsEntry" (id, "productId", period, "plannedQty", source, status, "woGenerated", "scheduledAt", "createdAt") VALUES ('cmr1etq4s000qo2mvtttomfku', 'cmr1aaeem0074o2bd83fcsf58', '2026-08', 5000.0000, 'FORECAST', 'DRAFT', false, '2026-07-31 17:00:00', '2026-07-01 01:41:40.876');
INSERT INTO public."MpsEntry" (id, "productId", period, "plannedQty", source, status, "woGenerated", "scheduledAt", "createdAt") VALUES ('cmr1euj9b000ao2tmujkt8xwo', 'cmr1aaeem0076o2bdtd7jc6eh', '2026-09', 17.0000, 'FORECAST', 'DRAFT', false, NULL, '2026-07-01 01:42:18.623');
INSERT INTO public."MpsEntry" (id, "productId", period, "plannedQty", source, status, "woGenerated", "scheduledAt", "createdAt") VALUES ('cmr1euj9c000co2tmtybvbqjd', 'cmr1aaeen0078o2bdyyzfkapz', '2026-09', 0.0000, 'FORECAST', 'DRAFT', false, NULL, '2026-07-01 01:42:18.625');
INSERT INTO public."MpsEntry" (id, "productId", period, "plannedQty", source, status, "woGenerated", "scheduledAt", "createdAt") VALUES ('cmr1euj9d000eo2tmh7ehrg48', 'cmr1aaeem0074o2bd83fcsf58', '2026-09', 200.0000, 'FORECAST', 'RELEASED', true, '2026-09-05 00:00:00', '2026-07-01 01:42:18.625');
INSERT INTO public."MpsEntry" (id, "productId", period, "plannedQty", source, status, "woGenerated", "scheduledAt", "createdAt") VALUES ('cmr1ewcin002bo2tmkky7xba9', 'cmr1aaeem0076o2bdtd7jc6eh', '2026-10', 17.0000, 'FORECAST', 'DRAFT', false, NULL, '2026-07-01 01:43:43.199');
INSERT INTO public."MpsEntry" (id, "productId", period, "plannedQty", source, status, "woGenerated", "scheduledAt", "createdAt") VALUES ('cmr1ewcio002do2tmx9znmkiv', 'cmr1aaeen0078o2bdyyzfkapz', '2026-10', 0.0000, 'FORECAST', 'DRAFT', false, NULL, '2026-07-01 01:43:43.2');
INSERT INTO public."MpsEntry" (id, "productId", period, "plannedQty", source, status, "woGenerated", "scheduledAt", "createdAt") VALUES ('cmr1ewcio002fo2tmi8yhsktu', 'cmr1aaeem0074o2bd83fcsf58', '2026-10', 300.0000, 'FORECAST', 'RELEASED', true, '2026-10-10 00:00:00', '2026-07-01 01:43:43.201');
INSERT INTO public."MpsEntry" (id, "productId", period, "plannedQty", source, status, "woGenerated", "scheduledAt", "createdAt") VALUES ('cmr1fckqd000co2undyhaps97', 'cmr1aaeen0078o2bdyyzfkapz', '2027-01', 500.0000, 'FORECAST', 'FIRM', false, '2027-01-04 00:00:00', '2026-07-01 01:56:20.342');
INSERT INTO public."MpsEntry" (id, "productId", period, "plannedQty", source, status, "woGenerated", "scheduledAt", "createdAt") VALUES ('cmr1fckqe000eo2unsqz6h9kb', 'cmr1aaeem0074o2bd83fcsf58', '2027-01', 500.0000, 'FORECAST', 'RELEASED', true, '2027-01-04 00:00:00', '2026-07-01 01:56:20.343');
INSERT INTO public."MpsEntry" (id, "productId", period, "plannedQty", source, status, "woGenerated", "scheduledAt", "createdAt") VALUES ('cmr1fckqc000ao2unrvdeuqdq', 'cmr1aaeem0076o2bdtd7jc6eh', '2027-01', 500.0000, 'FORECAST', 'RELEASED', true, '2027-01-04 00:00:00', '2026-07-01 01:56:20.34');


--
-- Data for Name: NumberSequence; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."NumberSequence" (id, key, prefix, "nextValue", "updatedAt") VALUES ('cmr1aucs40016o26a1bkb05xu', 'SHP', 'SHP', 2, '2026-06-30 23:50:11.764');
INSERT INTO public."NumberSequence" (id, key, prefix, "nextValue", "updatedAt") VALUES ('cmr1aaeg1009zo2bddpex0fi1', 'INV', 'INV', 3, '2026-06-30 23:50:11.773');
INSERT INTO public."NumberSequence" (id, key, prefix, "nextValue", "updatedAt") VALUES ('cmr1aaeg100a1o2bd9hjb5ije', 'PAY', 'PAY', 3, '2026-06-30 23:50:11.786');
INSERT INTO public."NumberSequence" (id, key, prefix, "nextValue", "updatedAt") VALUES ('cmr1cg08z000ho2ti4wpx6i67', 'QUO', 'QUO', 2, '2026-07-01 00:35:01.572');
INSERT INTO public."NumberSequence" (id, key, prefix, "nextValue", "updatedAt") VALUES ('cmr1aaeg100a0o2bd8xglhwh1', 'SO', 'SO', 5, '2026-07-01 00:35:01.587');
INSERT INTO public."NumberSequence" (id, key, prefix, "nextValue", "updatedAt") VALUES ('cmr1cg09p000vo2ti1499kkzo', 'OPN', 'OPN', 3, '2026-07-01 00:35:01.618');
INSERT INTO public."NumberSequence" (id, key, prefix, "nextValue", "updatedAt") VALUES ('cmr1cg0b8001co2tidgdc3ao4', 'PRL', 'PRL', 4, '2026-07-01 00:35:01.657');
INSERT INTO public."NumberSequence" (id, key, prefix, "nextValue", "updatedAt") VALUES ('cmr1cg0c3001to2ti9zwpe0yc', 'CMP', 'CMP', 2, '2026-07-01 00:35:01.684');
INSERT INTO public."NumberSequence" (id, key, prefix, "nextValue", "updatedAt") VALUES ('cmr1eujaz000uo2tma40bhf90', 'MI', 'MI', 2, '2026-07-01 01:42:18.683');
INSERT INTO public."NumberSequence" (id, key, prefix, "nextValue", "updatedAt") VALUES ('cmr1aucqr000oo26atdumzwby', 'JE', 'JE', 7, '2026-07-01 01:42:18.727');
INSERT INTO public."NumberSequence" (id, key, prefix, "nextValue", "updatedAt") VALUES ('cmr1ascvv0003o2fanip893el', 'WO', 'WO', 7, '2026-07-01 01:56:20.382');


--
-- Data for Name: Payment; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Payment" (id, number, "invoiceId", amount, method, reference, "paidAt") VALUES ('cmr1aaeft009po2bdl9dgf8a4', 'PAY-2026-000001', 'cmr1aaefr009no2bdosycwff9', 20000000.00, 'VA', 'BCA-VA-0099', '2026-06-30 23:34:40.794');
INSERT INTO public."Payment" (id, number, "invoiceId", amount, method, reference, "paidAt") VALUES ('cmr1aucsq001oo26ay2dsg6zs', 'PAY-2026-000002', 'cmr1aucsd001do26aobl4jgju', 1026750.00, 'VA', 'BCA-VA-1', '2026-06-30 23:50:11.786');


--
-- Data for Name: Payroll; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Payroll" (id, number, "employeeId", period, base, overtime, deductions, net, "createdAt") VALUES ('cmr1cg0b9001eo2tigfjmlcw2', 'PRL-2026-000001', 'cmr1aaefj0096o2bdtqivtjos', '2026-06', 4200000.00, 0.00, 42000.00, 4158000.00, '2026-07-01 00:35:01.653');
INSERT INTO public."Payroll" (id, number, "employeeId", period, base, overtime, deductions, net, "createdAt") VALUES ('cmr1cg0bc001ho2titvksay5g', 'PRL-2026-000002', 'cmr1aaefj0097o2bdeq524ny8', '2026-06', 4200000.00, 0.00, 42000.00, 4158000.00, '2026-07-01 00:35:01.656');
INSERT INTO public."Payroll" (id, number, "employeeId", period, base, overtime, deductions, net, "createdAt") VALUES ('cmr1cg0bd001ko2tirw0ti44t', 'PRL-2026-000003', 'cmr1aaefj0098o2bdfpcif442', '2026-06', 3800000.00, 0.00, 38000.00, 3762000.00, '2026-07-01 00:35:01.657');


--
-- Data for Name: Permission; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0000o2bd3k87h3ar', 'master.product.view', 'Master Data', 'master.product.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0001o2bdui6ta2p5', 'master.product.create', 'Master Data', 'master.product.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0002o2bdfy74e7mm', 'master.product.update', 'Master Data', 'master.product.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0003o2bdackand83', 'master.product.delete', 'Master Data', 'master.product.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0004o2bde8zhaqs3', 'procurement.supplier.view', 'Procurement', 'procurement.supplier.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0005o2bdmf18jjj4', 'procurement.supplier.create', 'Procurement', 'procurement.supplier.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0006o2bdtl7zisq4', 'procurement.supplier.update', 'Procurement', 'procurement.supplier.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0007o2bd40o5ehot', 'procurement.supplier.delete', 'Procurement', 'procurement.supplier.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0008o2bd32vgcxv2', 'procurement.pr.view', 'Procurement', 'procurement.pr.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0009o2bdu8gjmrrh', 'procurement.pr.create', 'Procurement', 'procurement.pr.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000ao2bdt1mv85f9', 'procurement.pr.update', 'Procurement', 'procurement.pr.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000bo2bd1r1ni6d1', 'procurement.pr.delete', 'Procurement', 'procurement.pr.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000co2bdfbujm2mc', 'procurement.po.view', 'Procurement', 'procurement.po.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000do2bdl22guc3t', 'procurement.po.create', 'Procurement', 'procurement.po.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000eo2bdjx79vhfc', 'procurement.po.update', 'Procurement', 'procurement.po.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000fo2bd8hgpn66z', 'procurement.po.delete', 'Procurement', 'procurement.po.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000go2bdqaf4vjve', 'inventory.warehouse.view', 'Inventory & WMS', 'inventory.warehouse.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000ho2bdcrjro52t', 'inventory.warehouse.create', 'Inventory & WMS', 'inventory.warehouse.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000io2bdk1vwrilq', 'inventory.warehouse.update', 'Inventory & WMS', 'inventory.warehouse.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000jo2bdpm5wvsl9', 'inventory.warehouse.delete', 'Inventory & WMS', 'inventory.warehouse.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000ko2bd4c3firoc', 'inventory.stock.view', 'Inventory & WMS', 'inventory.stock.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000lo2bdx6ug6a8c', 'inventory.stock.create', 'Inventory & WMS', 'inventory.stock.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000mo2bd8mpccrs9', 'inventory.stock.update', 'Inventory & WMS', 'inventory.stock.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000no2bdrv1a19ei', 'inventory.stock.delete', 'Inventory & WMS', 'inventory.stock.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000oo2bdr6y8gjfh', 'inventory.opname.view', 'Inventory & WMS', 'inventory.opname.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000po2bdcqsdpzw6', 'inventory.opname.create', 'Inventory & WMS', 'inventory.opname.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000qo2bdhj62t16b', 'inventory.opname.update', 'Inventory & WMS', 'inventory.opname.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000ro2bd07u43v6m', 'inventory.opname.delete', 'Inventory & WMS', 'inventory.opname.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000so2bdkj39edtq', 'production.bom.view', 'Produksi', 'production.bom.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000to2bdzpe4roxz', 'production.bom.create', 'Produksi', 'production.bom.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000uo2bdqeh6o4d8', 'production.bom.update', 'Produksi', 'production.bom.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000vo2bd49sdhoo4', 'production.bom.delete', 'Produksi', 'production.bom.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000wo2bdjmgsvqaz', 'production.wo.view', 'Produksi', 'production.wo.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000xo2bd8t0qajxg', 'production.wo.create', 'Produksi', 'production.wo.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000yo2bdrew7s0a6', 'production.wo.update', 'Produksi', 'production.wo.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n000zo2bdqn4c5t53', 'production.wo.delete', 'Produksi', 'production.wo.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0010o2bdh8hlquv2', 'production.plan.view', 'Produksi', 'production.plan.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0011o2bdeccom9v1', 'production.plan.create', 'Produksi', 'production.plan.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0012o2bd0f2vogqv', 'production.plan.update', 'Produksi', 'production.plan.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0013o2bd41e5535h', 'production.plan.delete', 'Produksi', 'production.plan.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0014o2bdg6glxdk8', 'qc.test.view', 'Quality (QC/QA)', 'qc.test.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0015o2bd2k7jcxhb', 'qc.test.create', 'Quality (QC/QA)', 'qc.test.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0016o2bdxnp5j8uf', 'qc.test.update', 'Quality (QC/QA)', 'qc.test.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0017o2bd0bymv3df', 'qc.test.delete', 'Quality (QC/QA)', 'qc.test.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0018o2bd7lqy8eu4', 'eam.machine.view', 'Maintenance (EAM)', 'eam.machine.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0019o2bd8dpxfxps', 'eam.machine.create', 'Maintenance (EAM)', 'eam.machine.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001ao2bd0bxu91hk', 'eam.machine.update', 'Maintenance (EAM)', 'eam.machine.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001bo2bdnc7px1fy', 'eam.machine.delete', 'Maintenance (EAM)', 'eam.machine.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001co2bdio5mhuml', 'eam.maintenance.view', 'Maintenance (EAM)', 'eam.maintenance.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001do2bdw7jnc751', 'eam.maintenance.create', 'Maintenance (EAM)', 'eam.maintenance.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001eo2bdc90m294y', 'eam.maintenance.update', 'Maintenance (EAM)', 'eam.maintenance.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001fo2bdlvdkufoq', 'eam.maintenance.delete', 'Maintenance (EAM)', 'eam.maintenance.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001go2bd9t3uvmzn', 'sales.customer.view', 'Sales & CRM', 'sales.customer.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001ho2bdserr0edl', 'sales.customer.create', 'Sales & CRM', 'sales.customer.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001io2bd3wdc2cq5', 'sales.customer.update', 'Sales & CRM', 'sales.customer.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001jo2bdo2s6qjj5', 'sales.customer.delete', 'Sales & CRM', 'sales.customer.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001ko2bdlfng38r6', 'sales.quotation.view', 'Sales & CRM', 'sales.quotation.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001lo2bdrzpkj0ev', 'sales.quotation.create', 'Sales & CRM', 'sales.quotation.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001mo2bdb7yfkf2l', 'sales.quotation.update', 'Sales & CRM', 'sales.quotation.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001no2bdrwpw5cbf', 'sales.quotation.delete', 'Sales & CRM', 'sales.quotation.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001oo2bdxiv7yg0s', 'sales.order.view', 'Sales & CRM', 'sales.order.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001po2bd483ov2ty', 'sales.order.create', 'Sales & CRM', 'sales.order.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001qo2bdkg93gigp', 'sales.order.update', 'Sales & CRM', 'sales.order.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001ro2bdsp7q899m', 'sales.order.delete', 'Sales & CRM', 'sales.order.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001so2bd8qxqe61e', 'sales.pricing.view', 'Sales & CRM', 'sales.pricing.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001to2bdus2ojjfx', 'sales.pricing.create', 'Sales & CRM', 'sales.pricing.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001uo2bdvbs6eu34', 'sales.pricing.update', 'Sales & CRM', 'sales.pricing.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001vo2bdb3v6sjvc', 'sales.pricing.delete', 'Sales & CRM', 'sales.pricing.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001wo2bdh3pgdwys', 'crm.contact.view', 'Sales & CRM', 'crm.contact.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001xo2bd3wl0dbcz', 'crm.contact.create', 'Sales & CRM', 'crm.contact.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001yo2bdk9ebnp1r', 'crm.contact.update', 'Sales & CRM', 'crm.contact.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n001zo2bd7a03lk8h', 'crm.contact.delete', 'Sales & CRM', 'crm.contact.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0020o2bd1crgr8i4', 'crm.complaint.view', 'Sales & CRM', 'crm.complaint.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0021o2bddzfhioc8', 'crm.complaint.create', 'Sales & CRM', 'crm.complaint.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0022o2bd3po9m7w3', 'crm.complaint.update', 'Sales & CRM', 'crm.complaint.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0023o2bda79e420q', 'crm.complaint.delete', 'Sales & CRM', 'crm.complaint.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0024o2bd5xsiwkdx', 'logistics.fleet.view', 'Logistics', 'logistics.fleet.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0025o2bdz9n5kq01', 'logistics.fleet.create', 'Logistics', 'logistics.fleet.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0026o2bde2m6tkoh', 'logistics.fleet.update', 'Logistics', 'logistics.fleet.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0027o2bdobrco6ko', 'logistics.fleet.delete', 'Logistics', 'logistics.fleet.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0028o2bdqu9pbxgn', 'logistics.shipment.view', 'Logistics', 'logistics.shipment.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0029o2bd5lo0fnje', 'logistics.shipment.create', 'Logistics', 'logistics.shipment.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002ao2bdu208vseg', 'logistics.shipment.update', 'Logistics', 'logistics.shipment.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002bo2bd0kxq93q7', 'logistics.shipment.delete', 'Logistics', 'logistics.shipment.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002co2bdw9ljdt7k', 'finance.gl.view', 'Finance', 'finance.gl.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002do2bdjc93hyxx', 'finance.gl.create', 'Finance', 'finance.gl.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002eo2bdzhy520uv', 'finance.gl.update', 'Finance', 'finance.gl.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002fo2bdl2bgnxce', 'finance.gl.delete', 'Finance', 'finance.gl.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002go2bdphppbtus', 'finance.invoice.view', 'Finance', 'finance.invoice.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002ho2bdthsykyzh', 'finance.invoice.create', 'Finance', 'finance.invoice.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002io2bdzb18at3s', 'finance.invoice.update', 'Finance', 'finance.invoice.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002jo2bdjlmof4c0', 'finance.invoice.delete', 'Finance', 'finance.invoice.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002ko2bdccaf7cqf', 'finance.payment.view', 'Finance', 'finance.payment.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002lo2bd8zj20vez', 'finance.payment.create', 'Finance', 'finance.payment.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002mo2bdz9gq9o44', 'finance.payment.update', 'Finance', 'finance.payment.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002no2bd64iz2ulu', 'finance.payment.delete', 'Finance', 'finance.payment.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002oo2bdlhi5pcvb', 'hr.employee.view', 'HR & Payroll', 'hr.employee.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002po2bdp70f6iw2', 'hr.employee.create', 'HR & Payroll', 'hr.employee.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002qo2bdbyk7oytj', 'hr.employee.update', 'HR & Payroll', 'hr.employee.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002ro2bd8sysalve', 'hr.employee.delete', 'HR & Payroll', 'hr.employee.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002so2bdb8k4ezgv', 'hr.attendance.view', 'HR & Payroll', 'hr.attendance.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002to2bd5zanksm9', 'hr.attendance.create', 'HR & Payroll', 'hr.attendance.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002uo2bdgrkn62a4', 'hr.attendance.update', 'HR & Payroll', 'hr.attendance.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002vo2bd4sqngyqm', 'hr.attendance.delete', 'HR & Payroll', 'hr.attendance.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002wo2bd2lj3cust', 'hr.payroll.view', 'HR & Payroll', 'hr.payroll.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002xo2bd7p41f30d', 'hr.payroll.create', 'HR & Payroll', 'hr.payroll.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002yo2bdcjyjd2nh', 'hr.payroll.update', 'HR & Payroll', 'hr.payroll.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n002zo2bdi6kvforg', 'hr.payroll.delete', 'HR & Payroll', 'hr.payroll.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0030o2bd1phb4dw4', 'rnd.formula.view', 'R&D / PLM', 'rnd.formula.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0031o2bdl3o9k76u', 'rnd.formula.create', 'R&D / PLM', 'rnd.formula.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0032o2bd0fap72za', 'rnd.formula.update', 'R&D / PLM', 'rnd.formula.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0033o2bdmssvlala', 'rnd.formula.delete', 'R&D / PLM', 'rnd.formula.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0034o2bdmjsvjavd', 'recall.trace.view', 'Recall & Traceability', 'recall.trace.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0035o2bdjact3e5t', 'recall.trace.create', 'Recall & Traceability', 'recall.trace.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0036o2bd1qef3i1w', 'recall.trace.update', 'Recall & Traceability', 'recall.trace.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0037o2bd6qabc29j', 'recall.trace.delete', 'Recall & Traceability', 'recall.trace.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0038o2bdlhl5b7t2', 'dms.doc.view', 'DMS Compliance', 'dms.doc.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0039o2bd5oa6yqan', 'dms.doc.create', 'DMS Compliance', 'dms.doc.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003ao2bd0x4vjadv', 'dms.doc.update', 'DMS Compliance', 'dms.doc.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003bo2bd5xwfhgo6', 'dms.doc.delete', 'DMS Compliance', 'dms.doc.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003co2bdsts6mbtd', 'hse.waste.view', 'HSE & Waste', 'hse.waste.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003do2bdvbop6vxj', 'hse.waste.create', 'HSE & Waste', 'hse.waste.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003eo2bdrfm5xskz', 'hse.waste.update', 'HSE & Waste', 'hse.waste.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003fo2bdfmxpobdq', 'hse.waste.delete', 'HSE & Waste', 'hse.waste.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003go2bdbijbbgzu', 'bi.dashboard.view', 'Business Intelligence', 'bi.dashboard.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003ho2bdetwikuk9', 'bi.dashboard.create', 'Business Intelligence', 'bi.dashboard.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003io2bdus1qgsqc', 'bi.dashboard.update', 'Business Intelligence', 'bi.dashboard.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003jo2bdj8dhsvdk', 'bi.dashboard.delete', 'Business Intelligence', 'bi.dashboard.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003ko2bd60bquygw', 'admin.user.view', 'Sistem & RBAC', 'admin.user.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003lo2bdqedkik9m', 'admin.user.create', 'Sistem & RBAC', 'admin.user.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003mo2bd6y19twtm', 'admin.user.update', 'Sistem & RBAC', 'admin.user.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003no2bdmyxn7yvm', 'admin.user.delete', 'Sistem & RBAC', 'admin.user.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003oo2bddyls2h9q', 'admin.role.view', 'Sistem & RBAC', 'admin.role.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003po2bdl6mozlbu', 'admin.role.create', 'Sistem & RBAC', 'admin.role.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003qo2bdryperfja', 'admin.role.update', 'Sistem & RBAC', 'admin.role.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003ro2bddb160xfq', 'admin.role.delete', 'Sistem & RBAC', 'admin.role.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003so2bdi5v9uy3o', 'admin.audit.view', 'Sistem & RBAC', 'admin.audit.view');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003to2bd5htcq885', 'admin.audit.create', 'Sistem & RBAC', 'admin.audit.create');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003uo2bd622u8tlc', 'admin.audit.update', 'Sistem & RBAC', 'admin.audit.update');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003vo2bdvx24fcwu', 'admin.audit.delete', 'Sistem & RBAC', 'admin.audit.delete');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003wo2bd9kdc1niw', 'procurement.mrp.run', 'Procurement', 'Jalankan kalkulasi MRP');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003xo2bdzjue2r72', 'procurement.po.approve', 'Procurement', 'Setujui Purchase Order');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003yo2bdidsv0ttk', 'procurement.receive', 'Procurement', 'Terima barang (GRN)');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n003zo2bdrls7vjlf', 'inventory.receive', 'Inventory & WMS', 'Terima stok ke gudang');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0040o2bdxm2n8im1', 'production.wo.complete', 'Produksi', 'Selesaikan Work Order (hitung HPP)');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0041o2bdtmiyxccv', 'qc.release', 'Quality (QC/QA)', 'Rilis batch dari karantina');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0042o2bdha9rcwzq', 'rnd.formula.approve', 'R&D / PLM', 'Promosikan formula ke BOM produksi');
INSERT INTO public."Permission" (id, code, module, description) VALUES ('cmr1aae8n0043o2bd6txvb89t', 'recall.trigger', 'Recall & Traceability', 'Picu Mock Recall');


--
-- Data for Name: PriceTierItem; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Data for Name: PurchaseOrderLine; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Data for Name: PurchaseRequisition; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Data for Name: PurchaseRequisitionLine; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Data for Name: StockItem; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."StockItem" (id, "productId", "warehouseId", "locationId", "batchNo", "lotNo", qty, "unitCost", "expiryDate", "qcStatus", "receivedAt") VALUES ('cmr1aaef4008fo2bd8qobqjek', 'cmr1aaeem0074o2bd83fcsf58', 'cmr1aaeet007ko2bdauh7gz0r', NULL, 'WO-SAMBAL-001', NULL, 2400.0000, 11200.0000, '2027-06-30 23:34:40.757', 'PASSED', '2026-06-30 23:34:40.768');
INSERT INTO public."StockItem" (id, "productId", "warehouseId", "locationId", "batchNo", "lotNo", qty, "unitCost", "expiryDate", "qcStatus", "receivedAt") VALUES ('cmr1aaef5008jo2bdvdr35lhb', 'cmr1aaeef006ko2bdl3rcqq1s', 'cmr1aaeer007jo2bdt7ssdux1', NULL, 'CABAI-2606B', NULL, 120.0000, 47000.0000, '2026-07-12 23:34:40.757', 'QUARANTINE', '2026-06-30 23:34:40.769');
INSERT INTO public."StockItem" (id, "productId", "warehouseId", "locationId", "batchNo", "lotNo", qty, "unitCost", "expiryDate", "qcStatus", "receivedAt") VALUES ('cmr1aucqk000lo26afa91s8bw', 'cmr1aaeem0074o2bd83fcsf58', 'cmr1aaeet007ko2bdauh7gz0r', NULL, 'WO-WO-2026-000002', NULL, 100.0000, 13047.0000, '2027-06-30 23:50:11.708', 'QUARANTINE', '2026-06-30 23:50:11.709');
INSERT INTO public."StockItem" (id, "productId", "warehouseId", "locationId", "batchNo", "lotNo", qty, "unitCost", "expiryDate", "qcStatus", "receivedAt") VALUES ('cmr1aaeeu007no2bd810bf78x', 'cmr1aaeef006ko2bdl3rcqq1s', 'cmr1aaeer007jo2bdt7ssdux1', NULL, 'CABAI-2606A', NULL, 274.8000, 45000.0000, '2026-07-14 23:34:40.757', 'PASSED', '2026-06-30 23:34:40.758');
INSERT INTO public."StockItem" (id, "productId", "warehouseId", "locationId", "batchNo", "lotNo", qty, "unitCost", "expiryDate", "qcStatus", "receivedAt") VALUES ('cmr1aaeey007ro2bdetq91yw9', 'cmr1aaeeh006mo2bdmvgw64l5', 'cmr1aaeer007jo2bdt7ssdux1', NULL, 'BWP-2606A', NULL, 164.5500, 38000.0000, '2026-08-29 23:34:40.757', 'PASSED', '2026-06-30 23:34:40.762');
INSERT INTO public."StockItem" (id, "productId", "warehouseId", "locationId", "batchNo", "lotNo", qty, "unitCost", "expiryDate", "qcStatus", "receivedAt") VALUES ('cmr1aaeez007vo2bd6v1hg5ib', 'cmr1aaeei006qo2bdf8l17c3y', 'cmr1aaeer007jo2bdt7ssdux1', NULL, 'GRM-2606A', NULL, 217.0000, 8000.0000, '2028-06-29 23:34:40.757', 'PASSED', '2026-06-30 23:34:40.763');
INSERT INTO public."StockItem" (id, "productId", "warehouseId", "locationId", "batchNo", "lotNo", qty, "unitCost", "expiryDate", "qcStatus", "receivedAt") VALUES ('cmr1aaef0007zo2bd91ew1978', 'cmr1aaeej006so2bd1h29yb9m', 'cmr1aaeer007jo2bdt7ssdux1', NULL, 'CUKA-2606A', NULL, 144.0000, 12000.0000, '2027-06-30 23:34:40.757', 'PASSED', '2026-06-30 23:34:40.764');
INSERT INTO public."StockItem" (id, "productId", "warehouseId", "locationId", "batchNo", "lotNo", qty, "unitCost", "expiryDate", "qcStatus", "receivedAt") VALUES ('cmr1aaef10083o2bd2lf4yd41', 'cmr1aaeek006wo2bdcxvdoxu6', 'cmr1aaeer007jo2bdt7ssdux1', NULL, 'BTL-2606A', NULL, 11700.0000, 2200.0000, NULL, 'PASSED', '2026-06-30 23:34:40.765');
INSERT INTO public."StockItem" (id, "productId", "warehouseId", "locationId", "batchNo", "lotNo", qty, "unitCost", "expiryDate", "qcStatus", "receivedAt") VALUES ('cmr1aaef20087o2bdirew39h7', 'cmr1aaeek006yo2bd59m6zvqd', 'cmr1aaeer007jo2bdt7ssdux1', NULL, 'TTP-2606A', NULL, 11700.0000, 350.0000, NULL, 'PASSED', '2026-06-30 23:34:40.766');
INSERT INTO public."StockItem" (id, "productId", "warehouseId", "locationId", "batchNo", "lotNo", qty, "unitCost", "expiryDate", "qcStatus", "receivedAt") VALUES ('cmr1aaef3008bo2bdd7hrbk5p', 'cmr1aaeel0070o2bde237q1rh', 'cmr1aaeer007jo2bdt7ssdux1', NULL, 'LBL-2606A', NULL, 11700.0000, 500.0000, NULL, 'PASSED', '2026-06-30 23:34:40.767');
INSERT INTO public."StockItem" (id, "productId", "warehouseId", "locationId", "batchNo", "lotNo", qty, "unitCost", "expiryDate", "qcStatus", "receivedAt") VALUES ('cmr1eujc2001oo2tmbrem5sxy', 'cmr1aaeem0074o2bd83fcsf58', 'cmr1aaeet007ko2bdauh7gz0r', NULL, 'WO-WO-2026-000003', NULL, 200.0000, 13047.0000, '2027-07-01 01:42:18.721', 'QUARANTINE', '2026-07-01 01:42:18.722');


--
-- Data for Name: QcTest; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Data for Name: Quotation; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Quotation" (id, number, "customerId", status, "validUntil", total, "createdAt") VALUES ('cmr1cg091000jo2ti0eup161a', 'QUO-2026-000001', 'cmr1aaefa008to2bdg3zxp4x4', 'ACCEPTED', NULL, 1500000.00, '2026-07-01 00:35:01.573');


--
-- Data for Name: QuotationLine; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."QuotationLine" (id, "quoteId", "productId", qty, price) VALUES ('cmr1cg091000lo2tiamrp8ng6', 'cmr1cg091000jo2ti0eup161a', 'cmr1aaeem0076o2bdtd7jc6eh', 100.0000, 15000.00);


--
-- Data for Name: RecallEvent; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Data for Name: RolePermission; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n003go2bdbijbbgzu');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n0000o2bd3k87h3ar');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n0004o2bde8zhaqs3');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n0008o2bd32vgcxv2');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n000co2bdfbujm2mc');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n000go2bdqaf4vjve');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n000ko2bd4c3firoc');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n000oo2bdr6y8gjfh');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n000so2bdkj39edtq');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n000wo2bdjmgsvqaz');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n0010o2bdh8hlquv2');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n0014o2bdg6glxdk8');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n0018o2bd7lqy8eu4');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n001co2bdio5mhuml');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n001go2bd9t3uvmzn');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n001ko2bdlfng38r6');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n001oo2bdxiv7yg0s');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n001so2bd8qxqe61e');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n001wo2bdh3pgdwys');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n0020o2bd1crgr8i4');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n0024o2bd5xsiwkdx');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n0028o2bdqu9pbxgn');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n002co2bdw9ljdt7k');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n002go2bdphppbtus');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n002ko2bdccaf7cqf');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n002oo2bdlhi5pcvb');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n002so2bdb8k4ezgv');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n002wo2bd2lj3cust');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n0030o2bd1phb4dw4');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n0034o2bdmjsvjavd');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n0038o2bdlhl5b7t2');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n003co2bdsts6mbtd');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n003ko2bd60bquygw');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n003oo2bddyls2h9q');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n003so2bdi5v9uy3o');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n003xo2bdzjue2r72');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae940045o2bd76n82d2n', 'cmr1aae8n001uo2bdvbs6eu34');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9c0046o2bduaa40pqr', 'cmr1aae8n0030o2bd1phb4dw4');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9c0046o2bduaa40pqr', 'cmr1aae8n0031o2bdl3o9k76u');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9c0046o2bduaa40pqr', 'cmr1aae8n0032o2bd0fap72za');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9c0046o2bduaa40pqr', 'cmr1aae8n0033o2bdmssvlala');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9c0046o2bduaa40pqr', 'cmr1aae8n000so2bdkj39edtq');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9c0046o2bduaa40pqr', 'cmr1aae8n0000o2bd3k87h3ar');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9e0047o2bdlip1y5ej', 'cmr1aae8n0014o2bdg6glxdk8');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9e0047o2bdlip1y5ej', 'cmr1aae8n0015o2bd2k7jcxhb');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9e0047o2bdlip1y5ej', 'cmr1aae8n0016o2bdxnp5j8uf');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9e0047o2bdlip1y5ej', 'cmr1aae8n0017o2bd0bymv3df');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9e0047o2bdlip1y5ej', 'cmr1aae8n000ko2bd4c3firoc');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9h0048o2bd8xaogu8r', 'cmr1aae8n0014o2bdg6glxdk8');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9h0048o2bd8xaogu8r', 'cmr1aae8n0015o2bd2k7jcxhb');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9h0048o2bd8xaogu8r', 'cmr1aae8n0016o2bdxnp5j8uf');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9h0048o2bd8xaogu8r', 'cmr1aae8n0017o2bd0bymv3df');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9h0048o2bd8xaogu8r', 'cmr1aae8n0041o2bdtmiyxccv');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9h0048o2bd8xaogu8r', 'cmr1aae8n0038o2bdlhl5b7t2');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9h0048o2bd8xaogu8r', 'cmr1aae8n0039o2bd5oa6yqan');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9h0048o2bd8xaogu8r', 'cmr1aae8n003ao2bd0x4vjadv');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9h0048o2bd8xaogu8r', 'cmr1aae8n003bo2bd5xwfhgo6');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9h0048o2bd8xaogu8r', 'cmr1aae8n0034o2bdmjsvjavd');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9h0048o2bd8xaogu8r', 'cmr1aae8n0035o2bdjact3e5t');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9h0048o2bd8xaogu8r', 'cmr1aae8n0036o2bd1qef3i1w');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9h0048o2bd8xaogu8r', 'cmr1aae8n0037o2bd6qabc29j');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9h0048o2bd8xaogu8r', 'cmr1aae8n0043o2bd6txvb89t');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9h0048o2bd8xaogu8r', 'cmr1aae8n0030o2bd1phb4dw4');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9h0048o2bd8xaogu8r', 'cmr1aae8n0042o2bdha9rcwzq');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9k0049o2bdr5aimpfx', 'cmr1aae8n000wo2bdjmgsvqaz');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9k0049o2bdr5aimpfx', 'cmr1aae8n0040o2bdxm2n8im1');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9k0049o2bdr5aimpfx', 'cmr1aae8n000yo2bdrew7s0a6');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9k0049o2bdr5aimpfx', 'cmr1aae8n000so2bdkj39edtq');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9k0049o2bdr5aimpfx', 'cmr1aae8n000ko2bd4c3firoc');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9m004ao2bdin5dobfh', 'cmr1aae8n000so2bdkj39edtq');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9m004ao2bdin5dobfh', 'cmr1aae8n000to2bdzpe4roxz');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9m004ao2bdin5dobfh', 'cmr1aae8n000uo2bdqeh6o4d8');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9m004ao2bdin5dobfh', 'cmr1aae8n000vo2bd49sdhoo4');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9m004ao2bdin5dobfh', 'cmr1aae8n000wo2bdjmgsvqaz');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9m004ao2bdin5dobfh', 'cmr1aae8n000xo2bd8t0qajxg');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9m004ao2bdin5dobfh', 'cmr1aae8n000yo2bdrew7s0a6');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9m004ao2bdin5dobfh', 'cmr1aae8n000zo2bdqn4c5t53');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9m004ao2bdin5dobfh', 'cmr1aae8n0040o2bdxm2n8im1');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9m004ao2bdin5dobfh', 'cmr1aae8n0010o2bdh8hlquv2');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9m004ao2bdin5dobfh', 'cmr1aae8n0011o2bdeccom9v1');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9m004ao2bdin5dobfh', 'cmr1aae8n0012o2bd0f2vogqv');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9m004ao2bdin5dobfh', 'cmr1aae8n0013o2bd41e5535h');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9m004ao2bdin5dobfh', 'cmr1aae8n0018o2bd7lqy8eu4');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9m004ao2bdin5dobfh', 'cmr1aae8n000ko2bd4c3firoc');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9m004ao2bdin5dobfh', 'cmr1aae8n0008o2bd32vgcxv2');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9m004ao2bdin5dobfh', 'cmr1aae8n003wo2bd9kdc1niw');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9m004ao2bdin5dobfh', 'cmr1aae8n003go2bdbijbbgzu');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9q004bo2bd0insib66', 'cmr1aae8n0018o2bd7lqy8eu4');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9q004bo2bd0insib66', 'cmr1aae8n0019o2bd8dpxfxps');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9q004bo2bd0insib66', 'cmr1aae8n001ao2bd0bxu91hk');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9q004bo2bd0insib66', 'cmr1aae8n001bo2bdnc7px1fy');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9q004bo2bd0insib66', 'cmr1aae8n001co2bdio5mhuml');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9q004bo2bd0insib66', 'cmr1aae8n001do2bdw7jnc751');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9q004bo2bd0insib66', 'cmr1aae8n001eo2bdc90m294y');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9q004bo2bd0insib66', 'cmr1aae8n001fo2bdlvdkufoq');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9s004co2bdtz7a15b1', 'cmr1aae8n000ko2bd4c3firoc');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9s004co2bdtz7a15b1', 'cmr1aae8n000mo2bd8mpccrs9');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9s004co2bdtz7a15b1', 'cmr1aae8n003zo2bdrls7vjlf');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9s004co2bdtz7a15b1', 'cmr1aae8n003yo2bdidsv0ttk');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9s004co2bdtz7a15b1', 'cmr1aae8n0028o2bdqu9pbxgn');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9w004do2bdle61u5ed', 'cmr1aae8n000ko2bd4c3firoc');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9w004do2bdle61u5ed', 'cmr1aae8n000lo2bdx6ug6a8c');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9w004do2bdle61u5ed', 'cmr1aae8n000mo2bd8mpccrs9');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9w004do2bdle61u5ed', 'cmr1aae8n000no2bdrv1a19ei');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9w004do2bdle61u5ed', 'cmr1aae8n000oo2bdr6y8gjfh');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9w004do2bdle61u5ed', 'cmr1aae8n000po2bdcqsdpzw6');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9w004do2bdle61u5ed', 'cmr1aae8n000qo2bdhj62t16b');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9w004do2bdle61u5ed', 'cmr1aae8n000ro2bd07u43v6m');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9w004do2bdle61u5ed', 'cmr1aae8n000go2bdqaf4vjve');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9w004do2bdle61u5ed', 'cmr1aae8n000ho2bdcrjro52t');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9w004do2bdle61u5ed', 'cmr1aae8n000io2bdk1vwrilq');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9w004do2bdle61u5ed', 'cmr1aae8n000jo2bdpm5wvsl9');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9w004do2bdle61u5ed', 'cmr1aae8n003yo2bdidsv0ttk');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9w004do2bdle61u5ed', 'cmr1aae8n0034o2bdmjsvjavd');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9w004do2bdle61u5ed', 'cmr1aae8n003go2bdbijbbgzu');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9z004eo2bdnh1hya3r', 'cmr1aae8n0024o2bd5xsiwkdx');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9z004eo2bdnh1hya3r', 'cmr1aae8n0025o2bdz9n5kq01');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9z004eo2bdnh1hya3r', 'cmr1aae8n0026o2bde2m6tkoh');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9z004eo2bdnh1hya3r', 'cmr1aae8n0027o2bdobrco6ko');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9z004eo2bdnh1hya3r', 'cmr1aae8n0028o2bdqu9pbxgn');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9z004eo2bdnh1hya3r', 'cmr1aae8n0029o2bd5lo0fnje');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9z004eo2bdnh1hya3r', 'cmr1aae8n002ao2bdu208vseg');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aae9z004eo2bdnh1hya3r', 'cmr1aae8n002bo2bd0kxq93q7');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea2004fo2bdzax6w6pl', 'cmr1aae8n0008o2bd32vgcxv2');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea2004fo2bdzax6w6pl', 'cmr1aae8n0009o2bdu8gjmrrh');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea2004fo2bdzax6w6pl', 'cmr1aae8n000ao2bdt1mv85f9');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea2004fo2bdzax6w6pl', 'cmr1aae8n000bo2bd1r1ni6d1');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea2004fo2bdzax6w6pl', 'cmr1aae8n000co2bdfbujm2mc');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea2004fo2bdzax6w6pl', 'cmr1aae8n000do2bdl22guc3t');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea2004fo2bdzax6w6pl', 'cmr1aae8n000eo2bdjx79vhfc');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea2004fo2bdzax6w6pl', 'cmr1aae8n0004o2bde8zhaqs3');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea2004fo2bdzax6w6pl', 'cmr1aae8n0005o2bdmf18jjj4');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea2004fo2bdzax6w6pl', 'cmr1aae8n0006o2bdtl7zisq4');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea2004fo2bdzax6w6pl', 'cmr1aae8n0007o2bd40o5ehot');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea2004fo2bdzax6w6pl', 'cmr1aae8n0000o2bd3k87h3ar');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea2004fo2bdzax6w6pl', 'cmr1aae8n003wo2bd9kdc1niw');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea4004go2bdytxsfzkw', 'cmr1aae8n0008o2bd32vgcxv2');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea4004go2bdytxsfzkw', 'cmr1aae8n0009o2bdu8gjmrrh');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea4004go2bdytxsfzkw', 'cmr1aae8n000ao2bdt1mv85f9');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea4004go2bdytxsfzkw', 'cmr1aae8n000bo2bd1r1ni6d1');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea4004go2bdytxsfzkw', 'cmr1aae8n000co2bdfbujm2mc');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea4004go2bdytxsfzkw', 'cmr1aae8n000do2bdl22guc3t');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea4004go2bdytxsfzkw', 'cmr1aae8n000eo2bdjx79vhfc');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea4004go2bdytxsfzkw', 'cmr1aae8n000fo2bd8hgpn66z');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea4004go2bdytxsfzkw', 'cmr1aae8n003xo2bdzjue2r72');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea4004go2bdytxsfzkw', 'cmr1aae8n003wo2bd9kdc1niw');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea4004go2bdytxsfzkw', 'cmr1aae8n0004o2bde8zhaqs3');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea4004go2bdytxsfzkw', 'cmr1aae8n0005o2bdmf18jjj4');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea4004go2bdytxsfzkw', 'cmr1aae8n0006o2bdtl7zisq4');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea4004go2bdytxsfzkw', 'cmr1aae8n0007o2bd40o5ehot');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea4004go2bdytxsfzkw', 'cmr1aae8n0000o2bd3k87h3ar');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea4004go2bdytxsfzkw', 'cmr1aae8n003go2bdbijbbgzu');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea6004ho2bdoeia1449', 'cmr1aae8n001ko2bdlfng38r6');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea6004ho2bdoeia1449', 'cmr1aae8n001lo2bdrzpkj0ev');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea6004ho2bdoeia1449', 'cmr1aae8n001mo2bdb7yfkf2l');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea6004ho2bdoeia1449', 'cmr1aae8n001no2bdrwpw5cbf');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea6004ho2bdoeia1449', 'cmr1aae8n001oo2bdxiv7yg0s');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea6004ho2bdoeia1449', 'cmr1aae8n001po2bd483ov2ty');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea6004ho2bdoeia1449', 'cmr1aae8n001qo2bdkg93gigp');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea6004ho2bdoeia1449', 'cmr1aae8n001wo2bdh3pgdwys');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea6004ho2bdoeia1449', 'cmr1aae8n001xo2bd3wl0dbcz');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea6004ho2bdoeia1449', 'cmr1aae8n001yo2bdk9ebnp1r');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea6004ho2bdoeia1449', 'cmr1aae8n001zo2bd7a03lk8h');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea6004ho2bdoeia1449', 'cmr1aae8n0020o2bd1crgr8i4');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea6004ho2bdoeia1449', 'cmr1aae8n0021o2bddzfhioc8');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea6004ho2bdoeia1449', 'cmr1aae8n0022o2bd3po9m7w3');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea6004ho2bdoeia1449', 'cmr1aae8n0023o2bda79e420q');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea6004ho2bdoeia1449', 'cmr1aae8n001go2bd9t3uvmzn');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea6004ho2bdoeia1449', 'cmr1aae8n001ho2bdserr0edl');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea6004ho2bdoeia1449', 'cmr1aae8n001io2bd3wdc2cq5');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea6004ho2bdoeia1449', 'cmr1aae8n001jo2bdo2s6qjj5');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea6004ho2bdoeia1449', 'cmr1aae8n0000o2bd3k87h3ar');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n001ko2bdlfng38r6');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n001lo2bdrzpkj0ev');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n001mo2bdb7yfkf2l');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n001no2bdrwpw5cbf');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n001oo2bdxiv7yg0s');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n001po2bd483ov2ty');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n001qo2bdkg93gigp');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n001ro2bdsp7q899m');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n001so2bd8qxqe61e');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n001to2bdus2ojjfx');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n001uo2bdvbs6eu34');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n001vo2bdb3v6sjvc');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n001go2bd9t3uvmzn');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n001ho2bdserr0edl');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n001io2bd3wdc2cq5');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n001jo2bdo2s6qjj5');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n001wo2bdh3pgdwys');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n001xo2bd3wl0dbcz');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n001yo2bdk9ebnp1r');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n001zo2bd7a03lk8h');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n0020o2bd1crgr8i4');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n0021o2bddzfhioc8');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n0022o2bd3po9m7w3');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n0023o2bda79e420q');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaea9004io2bda1bb86tg', 'cmr1aae8n003go2bdbijbbgzu');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeac004jo2bdz1jh9lw7', 'cmr1aae8n002go2bdphppbtus');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeac004jo2bdz1jh9lw7', 'cmr1aae8n002ho2bdthsykyzh');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeac004jo2bdz1jh9lw7', 'cmr1aae8n002io2bdzb18at3s');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeac004jo2bdz1jh9lw7', 'cmr1aae8n002jo2bdjlmof4c0');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeac004jo2bdz1jh9lw7', 'cmr1aae8n002ko2bdccaf7cqf');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeac004jo2bdz1jh9lw7', 'cmr1aae8n002lo2bd8zj20vez');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeac004jo2bdz1jh9lw7', 'cmr1aae8n002mo2bdz9gq9o44');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeac004jo2bdz1jh9lw7', 'cmr1aae8n002no2bd64iz2ulu');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeac004jo2bdz1jh9lw7', 'cmr1aae8n002co2bdw9ljdt7k');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeae004ko2bd9cipaspg', 'cmr1aae8n002go2bdphppbtus');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeae004ko2bd9cipaspg', 'cmr1aae8n002io2bdzb18at3s');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeae004ko2bd9cipaspg', 'cmr1aae8n002co2bdw9ljdt7k');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeae004ko2bd9cipaspg', 'cmr1aae8n0038o2bdlhl5b7t2');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeaf004lo2bdtapdwtzs', 'cmr1aae8n002co2bdw9ljdt7k');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeaf004lo2bdtapdwtzs', 'cmr1aae8n002do2bdjc93hyxx');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeaf004lo2bdtapdwtzs', 'cmr1aae8n002eo2bdzhy520uv');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeaf004lo2bdtapdwtzs', 'cmr1aae8n002fo2bdl2bgnxce');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeaf004lo2bdtapdwtzs', 'cmr1aae8n002go2bdphppbtus');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeaf004lo2bdtapdwtzs', 'cmr1aae8n002ho2bdthsykyzh');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeaf004lo2bdtapdwtzs', 'cmr1aae8n002io2bdzb18at3s');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeaf004lo2bdtapdwtzs', 'cmr1aae8n002jo2bdjlmof4c0');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeaf004lo2bdtapdwtzs', 'cmr1aae8n002ko2bdccaf7cqf');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeaf004lo2bdtapdwtzs', 'cmr1aae8n002lo2bd8zj20vez');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeaf004lo2bdtapdwtzs', 'cmr1aae8n002mo2bdz9gq9o44');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeaf004lo2bdtapdwtzs', 'cmr1aae8n002no2bd64iz2ulu');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeaf004lo2bdtapdwtzs', 'cmr1aae8n003go2bdbijbbgzu');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeah004mo2bdmk15amix', 'cmr1aae8n002oo2bdlhi5pcvb');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeah004mo2bdmk15amix', 'cmr1aae8n002po2bdp70f6iw2');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeah004mo2bdmk15amix', 'cmr1aae8n002qo2bdbyk7oytj');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeah004mo2bdmk15amix', 'cmr1aae8n002ro2bd8sysalve');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeah004mo2bdmk15amix', 'cmr1aae8n002so2bdb8k4ezgv');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeah004mo2bdmk15amix', 'cmr1aae8n002to2bd5zanksm9');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeah004mo2bdmk15amix', 'cmr1aae8n002uo2bdgrkn62a4');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeah004mo2bdmk15amix', 'cmr1aae8n002vo2bd4sqngyqm');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeah004mo2bdmk15amix', 'cmr1aae8n002wo2bd2lj3cust');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeah004mo2bdmk15amix', 'cmr1aae8n002xo2bd7p41f30d');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeah004mo2bdmk15amix', 'cmr1aae8n002yo2bdcjyjd2nh');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeah004mo2bdmk15amix', 'cmr1aae8n002zo2bdi6kvforg');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeak004no2bd28ynqxn0', 'cmr1aae8n003co2bdsts6mbtd');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeak004no2bd28ynqxn0', 'cmr1aae8n003do2bdvbop6vxj');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeak004no2bd28ynqxn0', 'cmr1aae8n003eo2bdrfm5xskz');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeak004no2bd28ynqxn0', 'cmr1aae8n003fo2bdfmxpobdq');
INSERT INTO public."RolePermission" ("roleId", "permissionId") VALUES ('cmr1aaeak004no2bd28ynqxn0', 'cmr1aae8n0038o2bdlhl5b7t2');


--
-- Data for Name: WorkCenter; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."WorkCenter" (id, code, name, "machineId", "dailyCapacityMins", "costPerHour", "isActive", efficiency, "minsPerShift", "shiftStartHour", "shiftsPerDay") VALUES ('cmr1etq3h0001o2mv6nsp2h7a', 'GILING', 'Stasiun Penggilingan', 'cmr1aaeff008xo2bd9uqge2sp', 480, 0.00, true, 90, 480, 7, 1);
INSERT INTO public."WorkCenter" (id, code, name, "machineId", "dailyCapacityMins", "costPerHour", "isActive", efficiency, "minsPerShift", "shiftStartHour", "shiftsPerDay") VALUES ('cmr1etq3t0003o2mv0al16dsf', 'MIXING', 'Stasiun Pencampuran', 'cmr1aaefd008wo2bdxolgnazq', 480, 0.00, true, 88, 480, 7, 1);
INSERT INTO public."WorkCenter" (id, code, name, "machineId", "dailyCapacityMins", "costPerHour", "isActive", efficiency, "minsPerShift", "shiftStartHour", "shiftsPerDay") VALUES ('cmr1etq3u0005o2mveoqwpi22', 'FILLING', 'Stasiun Pengisian', 'cmr1aaeff008yo2bduhw8z21m', 960, 0.00, true, 78, 480, 7, 2);
INSERT INTO public."WorkCenter" (id, code, name, "machineId", "dailyCapacityMins", "costPerHour", "isActive", efficiency, "minsPerShift", "shiftStartHour", "shiftsPerDay") VALUES ('cmr1etq3u0007o2mv8xp2smyp', 'STERIL', 'Stasiun Sterilisasi', 'cmr1aaeff008zo2bduesfyawl', 960, 0.00, true, 94, 480, 7, 2);
INSERT INTO public."WorkCenter" (id, code, name, "machineId", "dailyCapacityMins", "costPerHour", "isActive", efficiency, "minsPerShift", "shiftStartHour", "shiftsPerDay") VALUES ('cmr1etq3v0009o2mv4447c2cm', 'LABEL', 'Stasiun Pelabelan', NULL, 480, 0.00, true, 95, 480, 7, 1);


--
-- Data for Name: RoutingOperation; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."RoutingOperation" (id, "bomId", seq, name, "workCenterId", "minutesPerUnit", "setupMins") VALUES ('cmr1etq45000ao2mvp7kw504o', 'cmr1aaeen007ao2bdfaktadp1', 1, 'Penggilingan Cabai & Bawang', 'cmr1etq3h0001o2mv6nsp2h7a', 0.0500, 30);
INSERT INTO public."RoutingOperation" (id, "bomId", seq, name, "workCenterId", "minutesPerUnit", "setupMins") VALUES ('cmr1etq45000bo2mvn6umqain', 'cmr1aaeen007ao2bdfaktadp1', 2, 'Pencampuran & Pemasakan', 'cmr1etq3t0003o2mv0al16dsf', 0.0400, 25);
INSERT INTO public."RoutingOperation" (id, "bomId", seq, name, "workCenterId", "minutesPerUnit", "setupMins") VALUES ('cmr1etq45000co2mv8ji5vi71', 'cmr1aaeen007ao2bdfaktadp1', 3, 'Pengisian ke Botol', 'cmr1etq3u0005o2mveoqwpi22', 0.1000, 15);
INSERT INTO public."RoutingOperation" (id, "bomId", seq, name, "workCenterId", "minutesPerUnit", "setupMins") VALUES ('cmr1etq45000do2mvj4fzhp0o', 'cmr1aaeen007ao2bdfaktadp1', 4, 'Sterilisasi (Pasteurisasi)', 'cmr1etq3u0007o2mv8xp2smyp', 0.0800, 45);
INSERT INTO public."RoutingOperation" (id, "bomId", seq, name, "workCenterId", "minutesPerUnit", "setupMins") VALUES ('cmr1etq45000eo2mvdvsvo609', 'cmr1aaeen007ao2bdfaktadp1', 5, 'Pelabelan & Pengemasan', 'cmr1etq3v0009o2mv4447c2cm', 0.0500, 10);


--
-- Data for Name: SalesOrderLine; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."SalesOrderLine" (id, "soId", "productId", qty, price) VALUES ('cmr1aaefv009to2bdk7lrme9l', 'cmr1aaefv009ro2bdzqt9c5sh', 'cmr1aaeem0074o2bd83fcsf58', 2400.0000, 18500.00);
INSERT INTO public."SalesOrderLine" (id, "soId", "productId", qty, price) VALUES ('cmr1aucrs0011o26aipfoq3za', 'cmr1aucrs000zo26amlydwna3', 'cmr1aaeem0076o2bdtd7jc6eh', 50.0000, 18500.00);
INSERT INTO public."SalesOrderLine" (id, "soId", "productId", qty, price) VALUES ('cmr1cg07l0005o2tixwoe4dds', 'cmr1cg07l0003o2tiepo78xti', 'cmr1aaeen0078o2bdyyzfkapz', 10.0000, 22000.00);
INSERT INTO public."SalesOrderLine" (id, "soId", "productId", qty, price) VALUES ('cmr1cg09f000so2tirbi87tcd', 'cmr1cg09f000qo2ti6nmjknh9', 'cmr1aaeem0076o2bdtd7jc6eh', 100.0000, 15000.00);


--
-- Data for Name: Setting; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Setting" (id, key, value) VALUES ('cmr1fbt9z000ao2u1luf6fro7', 'ppc.workingWeekdays', '[1, 2, 3, 4, 5, 6]');


--
-- Data for Name: Shipment; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."Shipment" (id, number, "soId", "vehicleId", route, status, "tollCost", driver, "dispatchedAt", "createdAt") VALUES ('cmr1aucs50018o26a8w2vnmd7', 'SHP-2026-000001', 'cmr1aucrs000zo26amlydwna3', NULL, 'Karawang', 'IN_TRANSIT', 0.00, NULL, '2026-06-30 23:50:11.764', '2026-06-30 23:50:11.765');


--
-- Data for Name: StockMovement; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1aaeew007po2bd94tyivfe', 'cmr1aaeeu007no2bd810bf78x', 'cmr1aaeer007jo2bdt7ssdux1', 'RECEIPT', 350.0000, NULL, NULL, NULL, '2026-06-30 23:34:40.761');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1aaeey007to2bdpjp21poq', 'cmr1aaeey007ro2bdetq91yw9', 'cmr1aaeer007jo2bdt7ssdux1', 'RECEIPT', 180.0000, NULL, NULL, NULL, '2026-06-30 23:34:40.763');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1aaeez007xo2bd46ccqmtm', 'cmr1aaeez007vo2bd6v1hg5ib', 'cmr1aaeer007jo2bdt7ssdux1', 'RECEIPT', 220.0000, NULL, NULL, NULL, '2026-06-30 23:34:40.764');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1aaef00081o2bd3g6qgoiy', 'cmr1aaef0007zo2bd91ew1978', 'cmr1aaeer007jo2bdt7ssdux1', 'RECEIPT', 150.0000, NULL, NULL, NULL, '2026-06-30 23:34:40.765');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1aaef10085o2bdmhhikmyh', 'cmr1aaef10083o2bd2lf4yd41', 'cmr1aaeer007jo2bdt7ssdux1', 'RECEIPT', 12000.0000, NULL, NULL, NULL, '2026-06-30 23:34:40.766');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1aaef20089o2bd1uopx1ya', 'cmr1aaef20087o2bdirew39h7', 'cmr1aaeer007jo2bdt7ssdux1', 'RECEIPT', 12000.0000, NULL, NULL, NULL, '2026-06-30 23:34:40.767');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1aaef3008do2bd5itsjxdl', 'cmr1aaef3008bo2bdd7hrbk5p', 'cmr1aaeer007jo2bdt7ssdux1', 'RECEIPT', 12000.0000, NULL, NULL, NULL, '2026-06-30 23:34:40.768');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1aaef4008ho2bd6816h9oj', 'cmr1aaef4008fo2bd8qobqjek', 'cmr1aaeet007ko2bdauh7gz0r', 'RECEIPT', 2400.0000, NULL, NULL, NULL, '2026-06-30 23:34:40.769');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1aaef5008lo2bdmqjr1qgk', 'cmr1aaef5008jo2bdvdr35lhb', 'cmr1aaeer007jo2bdt7ssdux1', 'RECEIPT', 120.0000, NULL, NULL, NULL, '2026-06-30 23:34:40.77');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1aucq50007o26apfbzfn6u', 'cmr1aaeeu007no2bd810bf78x', 'cmr1aaeer007jo2bdt7ssdux1', 'ISSUE', -12.6000, 'WORK_ORDER', 'cmr1aucpo0003o26as41capuj', NULL, '2026-06-30 23:50:11.693');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1aucq90009o26a6xnaeuav', 'cmr1aaeey007ro2bdetq91yw9', 'cmr1aaeer007jo2bdt7ssdux1', 'ISSUE', -5.1500, 'WORK_ORDER', 'cmr1aucpo0003o26as41capuj', NULL, '2026-06-30 23:50:11.697');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1aucqc000bo26ao1274d4f', 'cmr1aaeez007vo2bd6v1hg5ib', 'cmr1aaeer007jo2bdt7ssdux1', 'ISSUE', -1.0000, 'WORK_ORDER', 'cmr1aucpo0003o26as41capuj', NULL, '2026-06-30 23:50:11.701');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1aucqe000do26aft4uap4r', 'cmr1aaef0007zo2bd91ew1978', 'cmr1aaeer007jo2bdt7ssdux1', 'ISSUE', -2.0000, 'WORK_ORDER', 'cmr1aucpo0003o26as41capuj', NULL, '2026-06-30 23:50:11.703');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1aucqg000fo26acgkuhxj4', 'cmr1aaef10083o2bd2lf4yd41', 'cmr1aaeer007jo2bdt7ssdux1', 'ISSUE', -100.0000, 'WORK_ORDER', 'cmr1aucpo0003o26as41capuj', NULL, '2026-06-30 23:50:11.704');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1aucqh000ho26as3dh0owk', 'cmr1aaef20087o2bdirew39h7', 'cmr1aaeer007jo2bdt7ssdux1', 'ISSUE', -100.0000, 'WORK_ORDER', 'cmr1aucpo0003o26as41capuj', NULL, '2026-06-30 23:50:11.706');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1aucqj000jo26a35y15eno', 'cmr1aaef3008bo2bdd7hrbk5p', 'cmr1aaeer007jo2bdt7ssdux1', 'ISSUE', -100.0000, 'WORK_ORDER', 'cmr1aucpo0003o26as41capuj', NULL, '2026-06-30 23:50:11.708');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1aucqm000no26aqd8dl6um', 'cmr1aucqk000lo26afa91s8bw', 'cmr1aaeet007ko2bdauh7gz0r', 'RECEIPT', 100.0000, 'WORK_ORDER', 'cmr1aucpo0003o26as41capuj', NULL, '2026-06-30 23:50:11.71');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1cg0ao0014o2tidx3jz6o3', 'cmr1aaeeu007no2bd810bf78x', 'cmr1aaeer007jo2bdt7ssdux1', 'ISSUE', -37.4000, 'OPNAME', 'cmr1cg0ab0010o2tiw45vn0yl', NULL, '2026-07-01 00:35:01.633');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1eujb3000wo2tm0qiw9w7n', 'cmr1aaeeu007no2bd810bf78x', 'cmr1aaeer007jo2bdt7ssdux1', 'ISSUE', -25.2000, 'MATERIAL_ISSUE', 'cmr1euj9w000lo2tmramsoxhl', NULL, '2026-07-01 01:42:18.687');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1eujbc000yo2tmvc8nu8ps', 'cmr1aaeey007ro2bdetq91yw9', 'cmr1aaeer007jo2bdt7ssdux1', 'ISSUE', -10.3000, 'MATERIAL_ISSUE', 'cmr1euj9w000lo2tmramsoxhl', NULL, '2026-07-01 01:42:18.696');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1eujbd0010o2tmqal8lciv', 'cmr1aaeez007vo2bd6v1hg5ib', 'cmr1aaeer007jo2bdt7ssdux1', 'ISSUE', -2.0000, 'MATERIAL_ISSUE', 'cmr1euj9w000lo2tmramsoxhl', NULL, '2026-07-01 01:42:18.698');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1eujbf0012o2tmgapi1pxx', 'cmr1aaef0007zo2bd91ew1978', 'cmr1aaeer007jo2bdt7ssdux1', 'ISSUE', -4.0000, 'MATERIAL_ISSUE', 'cmr1euj9w000lo2tmramsoxhl', NULL, '2026-07-01 01:42:18.699');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1eujbg0014o2tmxfgkmwlr', 'cmr1aaef10083o2bd2lf4yd41', 'cmr1aaeer007jo2bdt7ssdux1', 'ISSUE', -200.0000, 'MATERIAL_ISSUE', 'cmr1euj9w000lo2tmramsoxhl', NULL, '2026-07-01 01:42:18.701');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1eujbi0016o2tmpf7bslqi', 'cmr1aaef20087o2bdirew39h7', 'cmr1aaeer007jo2bdt7ssdux1', 'ISSUE', -200.0000, 'MATERIAL_ISSUE', 'cmr1euj9w000lo2tmramsoxhl', NULL, '2026-07-01 01:42:18.702');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1eujbj0018o2tmg6pa9vrt', 'cmr1aaef3008bo2bdd7hrbk5p', 'cmr1aaeer007jo2bdt7ssdux1', 'ISSUE', -200.0000, 'MATERIAL_ISSUE', 'cmr1euj9w000lo2tmramsoxhl', NULL, '2026-07-01 01:42:18.704');
INSERT INTO public."StockMovement" (id, "stockItemId", "warehouseId", type, qty, "refType", "refId", note, "createdAt") VALUES ('cmr1eujc3001qo2tmvwlc1q7r', 'cmr1eujc2001oo2tmbrem5sxy', 'cmr1aaeet007ko2bdauh7gz0r', 'RECEIPT', 200.0000, 'WORK_ORDER', 'cmr1euj9w000lo2tmramsoxhl', NULL, '2026-07-01 01:42:18.723');


--
-- Data for Name: StockOpname; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."StockOpname" (id, number, "warehouseId", status, note, "createdAt") VALUES ('cmr1cg09q000wo2ti61w9k60d', 'OPN-2026-000001', 'x', 'DRAFT', 'opname bulanan', '2026-07-01 00:35:01.598');
INSERT INTO public."StockOpname" (id, number, "warehouseId", status, note, "createdAt") VALUES ('cmr1cg0ab0010o2tiw45vn0yl', 'OPN-2026-000002', 'cmr1aaeer007jo2bdt7ssdux1', 'RECONCILED', 'opname juli', '2026-07-01 00:35:01.619');


--
-- Data for Name: SupplierEvaluation; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Data for Name: WasteLog; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- Data for Name: WorkOrderOperation; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public."WorkOrderOperation" (id, "woId", seq, name, "workCenterId", status, "plannedMins", "completedQty", operator, "startedAt", "finishedAt", "scheduledEnd", "scheduledStart") VALUES ('cmr1euj9w000oo2tmjxxjocer', 'cmr1euj9w000lo2tmramsoxhl', 2, 'Pencampuran & Pemasakan', 'cmr1etq3t0003o2mv0al16dsf', 'PENDING', 33, 0.0000, NULL, NULL, NULL, NULL, NULL);
INSERT INTO public."WorkOrderOperation" (id, "woId", seq, name, "workCenterId", status, "plannedMins", "completedQty", operator, "startedAt", "finishedAt", "scheduledEnd", "scheduledStart") VALUES ('cmr1euj9w000po2tmonm8dz9h', 'cmr1euj9w000lo2tmramsoxhl', 3, 'Pengisian ke Botol', 'cmr1etq3u0005o2mveoqwpi22', 'PENDING', 35, 0.0000, NULL, NULL, NULL, NULL, NULL);
INSERT INTO public."WorkOrderOperation" (id, "woId", seq, name, "workCenterId", status, "plannedMins", "completedQty", operator, "startedAt", "finishedAt", "scheduledEnd", "scheduledStart") VALUES ('cmr1euj9w000qo2tmistm3pv4', 'cmr1euj9w000lo2tmramsoxhl', 4, 'Sterilisasi (Pasteurisasi)', 'cmr1etq3u0007o2mv8xp2smyp', 'PENDING', 61, 0.0000, NULL, NULL, NULL, NULL, NULL);
INSERT INTO public."WorkOrderOperation" (id, "woId", seq, name, "workCenterId", status, "plannedMins", "completedQty", operator, "startedAt", "finishedAt", "scheduledEnd", "scheduledStart") VALUES ('cmr1euj9w000ro2tmcl7luzdp', 'cmr1euj9w000lo2tmramsoxhl', 5, 'Pelabelan & Pengemasan', 'cmr1etq3v0009o2mv4447c2cm', 'PENDING', 20, 0.0000, NULL, NULL, NULL, NULL, NULL);
INSERT INTO public."WorkOrderOperation" (id, "woId", seq, name, "workCenterId", status, "plannedMins", "completedQty", operator, "startedAt", "finishedAt", "scheduledEnd", "scheduledStart") VALUES ('cmr1euj9w000no2tm1385k8fj', 'cmr1euj9w000lo2tmramsoxhl', 1, 'Penggilingan Cabai & Bawang', 'cmr1etq3h0001o2mv6nsp2h7a', 'DONE', 40, 200.0000, 'Asep', NULL, '2026-07-01 01:42:18.715', NULL, NULL);
INSERT INTO public."WorkOrderOperation" (id, "woId", seq, name, "workCenterId", status, "plannedMins", "completedQty", operator, "startedAt", "finishedAt", "scheduledEnd", "scheduledStart") VALUES ('cmr1ewcj2002oo2tmi1c036qb', 'cmr1ewcj2002mo2tmnyn34yd3', 1, 'Penggilingan Cabai & Bawang', 'cmr1etq3h0001o2mv6nsp2h7a', 'PENDING', 45, 0.0000, NULL, NULL, NULL, '2026-07-01 07:45:00', '2026-07-01 07:00:00');
INSERT INTO public."WorkOrderOperation" (id, "woId", seq, name, "workCenterId", status, "plannedMins", "completedQty", operator, "startedAt", "finishedAt", "scheduledEnd", "scheduledStart") VALUES ('cmr1ewcj2002po2tmbkbitiig', 'cmr1ewcj2002mo2tmnyn34yd3', 2, 'Pencampuran & Pemasakan', 'cmr1etq3t0003o2mv0al16dsf', 'PENDING', 37, 0.0000, NULL, NULL, NULL, '2026-07-01 08:22:00', '2026-07-01 07:45:00');
INSERT INTO public."WorkOrderOperation" (id, "woId", seq, name, "workCenterId", status, "plannedMins", "completedQty", operator, "startedAt", "finishedAt", "scheduledEnd", "scheduledStart") VALUES ('cmr1ewcj2002qo2tme3vfhy7w', 'cmr1ewcj2002mo2tmnyn34yd3', 3, 'Pengisian ke Botol', 'cmr1etq3u0005o2mveoqwpi22', 'PENDING', 45, 0.0000, NULL, NULL, NULL, '2026-07-01 09:07:00', '2026-07-01 08:22:00');
INSERT INTO public."WorkOrderOperation" (id, "woId", seq, name, "workCenterId", status, "plannedMins", "completedQty", operator, "startedAt", "finishedAt", "scheduledEnd", "scheduledStart") VALUES ('cmr1ewcj2002ro2tmi0kof3wp', 'cmr1ewcj2002mo2tmnyn34yd3', 4, 'Sterilisasi (Pasteurisasi)', 'cmr1etq3u0007o2mv8xp2smyp', 'PENDING', 69, 0.0000, NULL, NULL, NULL, '2026-07-01 10:16:00', '2026-07-01 09:07:00');
INSERT INTO public."WorkOrderOperation" (id, "woId", seq, name, "workCenterId", status, "plannedMins", "completedQty", operator, "startedAt", "finishedAt", "scheduledEnd", "scheduledStart") VALUES ('cmr1ewcj2002so2tmuhkzw9um', 'cmr1ewcj2002mo2tmnyn34yd3', 5, 'Pelabelan & Pengemasan', 'cmr1etq3v0009o2mv4447c2cm', 'PENDING', 25, 0.0000, NULL, NULL, NULL, '2026-07-01 10:41:00', '2026-07-01 10:16:00');
INSERT INTO public."WorkOrderOperation" (id, "woId", seq, name, "workCenterId", status, "plannedMins", "completedQty", operator, "startedAt", "finishedAt", "scheduledEnd", "scheduledStart") VALUES ('cmr1fckr8000ro2unh0z7yxlz', 'cmr1fckr8000po2una9pgrdwx', 1, 'Penggilingan Cabai & Bawang', 'cmr1etq3h0001o2mv6nsp2h7a', 'PENDING', 55, 0.0000, NULL, NULL, NULL, '2026-07-01 08:40:00', '2026-07-01 07:45:00');
INSERT INTO public."WorkOrderOperation" (id, "woId", seq, name, "workCenterId", status, "plannedMins", "completedQty", operator, "startedAt", "finishedAt", "scheduledEnd", "scheduledStart") VALUES ('cmr1fckr8000so2unupcfaipb', 'cmr1fckr8000po2una9pgrdwx', 2, 'Pencampuran & Pemasakan', 'cmr1etq3t0003o2mv0al16dsf', 'PENDING', 45, 0.0000, NULL, NULL, NULL, '2026-07-01 09:25:00', '2026-07-01 08:40:00');
INSERT INTO public."WorkOrderOperation" (id, "woId", seq, name, "workCenterId", status, "plannedMins", "completedQty", operator, "startedAt", "finishedAt", "scheduledEnd", "scheduledStart") VALUES ('cmr1fckr8000to2unb7goel1n', 'cmr1fckr8000po2una9pgrdwx', 3, 'Pengisian ke Botol', 'cmr1etq3u0005o2mveoqwpi22', 'PENDING', 65, 0.0000, NULL, NULL, NULL, '2026-07-01 10:30:00', '2026-07-01 09:25:00');
INSERT INTO public."WorkOrderOperation" (id, "woId", seq, name, "workCenterId", status, "plannedMins", "completedQty", operator, "startedAt", "finishedAt", "scheduledEnd", "scheduledStart") VALUES ('cmr1fckr8000uo2un07v75w46', 'cmr1fckr8000po2una9pgrdwx', 4, 'Sterilisasi (Pasteurisasi)', 'cmr1etq3u0007o2mv8xp2smyp', 'PENDING', 85, 0.0000, NULL, NULL, NULL, '2026-07-01 11:55:00', '2026-07-01 10:30:00');
INSERT INTO public."WorkOrderOperation" (id, "woId", seq, name, "workCenterId", status, "plannedMins", "completedQty", operator, "startedAt", "finishedAt", "scheduledEnd", "scheduledStart") VALUES ('cmr1fckr8000vo2un4hxkwf9q', 'cmr1fckr8000po2una9pgrdwx', 5, 'Pelabelan & Pengemasan', 'cmr1etq3v0009o2mv4447c2cm', 'PENDING', 35, 0.0000, NULL, NULL, NULL, '2026-07-01 12:30:00', '2026-07-01 11:55:00');


--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) VALUES ('c4ccfe64-cd3b-46e2-9069-4fb2f915fdae', 'c6b17852b52164d231421643bbef84b6965f539216912dd007aae107e597883b', '2026-07-01 06:34:33.789905+07', '20260630233433_init', NULL, NULL, '2026-07-01 06:34:33.710431+07', 1);
INSERT INTO public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) VALUES ('40a01da3-6ed9-429f-9538-cea564586737', '3753c52cfb4aa5d456d15d414d9be71ae2ef36fd28bc38dfcae9a913f6e3027c', '2026-07-01 08:12:12.615535+07', '20260701011212_flip_reconciliation', NULL, NULL, '2026-07-01 08:12:12.612899+07', 1);
INSERT INTO public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) VALUES ('b9fabe6f-f43e-450e-b8c5-e5a98d3c2795', 'f06ef913c971229b6db0fc045a84bec07f2d1da80f879fb806a60173de2c53d9', '2026-07-01 08:34:32.631241+07', '20260701013432_ppic', NULL, NULL, '2026-07-01 08:34:32.611109+07', 1);
INSERT INTO public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) VALUES ('10009a01-db38-44db-819b-946ab24cef9c', '2f57f15fe0f5671e5a462ce3d6d79fb90096b8f7a4dbeac7d24d98f4aa935c49', '2026-07-01 08:53:02.500384+07', '20260701015302_finite_scheduling', NULL, NULL, '2026-07-01 08:53:02.495821+07', 1);


--
-- PostgreSQL database dump complete
--

