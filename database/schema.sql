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

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: Account; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Account" (
    id text NOT NULL,
    code text NOT NULL,
    name text NOT NULL,
    type text NOT NULL,
    "isActive" boolean DEFAULT true NOT NULL
);


--
-- Name: Attendance; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Attendance" (
    id text NOT NULL,
    "employeeId" text NOT NULL,
    date timestamp(3) without time zone NOT NULL,
    "checkIn" timestamp(3) without time zone,
    "checkOut" timestamp(3) without time zone,
    "overtimeHours" numeric(5,2) DEFAULT 0 NOT NULL,
    status text DEFAULT 'PRESENT'::text NOT NULL
);


--
-- Name: AuditLog; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."AuditLog" (
    id text NOT NULL,
    "userId" text,
    action text NOT NULL,
    entity text NOT NULL,
    "entityId" text,
    meta jsonb,
    ip text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: BinLocation; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."BinLocation" (
    id text NOT NULL,
    "warehouseId" text NOT NULL,
    code text NOT NULL,
    zone text
);


--
-- Name: Bom; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Bom" (
    id text NOT NULL,
    code text NOT NULL,
    "productId" text NOT NULL,
    version text DEFAULT '1.0'::text NOT NULL,
    "outputQty" numeric(18,4) DEFAULT 1 NOT NULL,
    "laborCost" numeric(18,4) DEFAULT 0 NOT NULL,
    "overheadCost" numeric(18,4) DEFAULT 0 NOT NULL,
    "isActive" boolean DEFAULT true NOT NULL,
    note text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: BomLine; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."BomLine" (
    id text NOT NULL,
    "bomId" text NOT NULL,
    "productId" text NOT NULL,
    qty numeric(18,4) NOT NULL,
    "scrapRate" numeric(5,2) DEFAULT 0 NOT NULL
);


--
-- Name: Category; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Category" (
    id text NOT NULL,
    name text NOT NULL,
    kind text NOT NULL
);


--
-- Name: Complaint; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Complaint" (
    id text NOT NULL,
    number text NOT NULL,
    "customerId" text NOT NULL,
    subject text NOT NULL,
    "batchNo" text,
    severity text DEFAULT 'LOW'::text NOT NULL,
    status text DEFAULT 'OPEN'::text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: ComplianceDoc; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."ComplianceDoc" (
    id text NOT NULL,
    code text NOT NULL,
    name text NOT NULL,
    category text NOT NULL,
    issuer text,
    number text,
    "issuedAt" timestamp(3) without time zone,
    "expiresAt" timestamp(3) without time zone,
    "fileUrl" text,
    status text DEFAULT 'VALID'::text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: CrmContact; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."CrmContact" (
    id text NOT NULL,
    "customerId" text NOT NULL,
    name text NOT NULL,
    role text,
    phone text,
    email text
);


--
-- Name: CrmInteraction; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."CrmInteraction" (
    id text NOT NULL,
    "contactId" text NOT NULL,
    channel text NOT NULL,
    stage text DEFAULT 'LEAD'::text NOT NULL,
    summary text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: Customer; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Customer" (
    id text NOT NULL,
    code text NOT NULL,
    name text NOT NULL,
    channel text DEFAULT 'DISTRIBUTOR'::text NOT NULL,
    "contactName" text,
    phone text,
    email text,
    address text,
    "priceTierId" text,
    "creditLimit" numeric(18,2) DEFAULT 0 NOT NULL,
    "isActive" boolean DEFAULT true NOT NULL
);


--
-- Name: Department; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Department" (
    id text NOT NULL,
    code text NOT NULL,
    name text NOT NULL
);


--
-- Name: Employee; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Employee" (
    id text NOT NULL,
    code text NOT NULL,
    name text NOT NULL,
    "departmentId" text,
    "position" text,
    shift text DEFAULT 'PAGI'::text NOT NULL,
    "baseSalary" numeric(18,2) DEFAULT 0 NOT NULL,
    "isDirectLabor" boolean DEFAULT false NOT NULL,
    "isActive" boolean DEFAULT true NOT NULL
);


--
-- Name: Forecast; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Forecast" (
    id text NOT NULL,
    "productId" text NOT NULL,
    period text NOT NULL,
    qty numeric(18,4) NOT NULL,
    method text DEFAULT 'MANUAL'::text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: Formulation; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Formulation" (
    id text NOT NULL,
    code text NOT NULL,
    name text NOT NULL,
    version text DEFAULT '0.1'::text NOT NULL,
    status text DEFAULT 'SANDBOX'::text NOT NULL,
    "targetYield" numeric(18,4) DEFAULT 1 NOT NULL,
    "estimatedHpp" numeric(18,4) DEFAULT 0 NOT NULL,
    note text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: FormulationLine; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."FormulationLine" (
    id text NOT NULL,
    "formulationId" text NOT NULL,
    "productId" text NOT NULL,
    qty numeric(18,4) NOT NULL
);


--
-- Name: FuelLog; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."FuelLog" (
    id text NOT NULL,
    "vehicleId" text NOT NULL,
    liters numeric(10,2) NOT NULL,
    cost numeric(12,2) NOT NULL,
    odometer integer,
    "loggedAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: GoodsReceipt; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."GoodsReceipt" (
    id text NOT NULL,
    number text NOT NULL,
    "poId" text NOT NULL,
    "receivedAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "dockNote" text,
    "receivedBy" text
);


--
-- Name: GoodsReceiptLine; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."GoodsReceiptLine" (
    id text NOT NULL,
    "grnId" text NOT NULL,
    "productId" text NOT NULL,
    qty numeric(18,4) NOT NULL,
    "batchNo" text NOT NULL,
    "expiryDate" timestamp(3) without time zone
);


--
-- Name: Holiday; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Holiday" (
    id text NOT NULL,
    date date NOT NULL,
    name text NOT NULL
);


--
-- Name: Invoice; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Invoice" (
    id text NOT NULL,
    number text NOT NULL,
    type text NOT NULL,
    "customerId" text,
    "soId" text,
    status text DEFAULT 'UNPAID'::text NOT NULL,
    "issueDate" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "dueDate" timestamp(3) without time zone,
    subtotal numeric(18,2) DEFAULT 0 NOT NULL,
    "taxRate" numeric(5,2) DEFAULT 11 NOT NULL,
    "taxAmount" numeric(18,2) DEFAULT 0 NOT NULL,
    total numeric(18,2) DEFAULT 0 NOT NULL,
    "paidAmount" numeric(18,2) DEFAULT 0 NOT NULL,
    "efakturNo" text,
    "vaNumber" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "flipBillId" text,
    "flipLinkUrl" text
);


--
-- Name: JournalEntry; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."JournalEntry" (
    id text NOT NULL,
    number text NOT NULL,
    date timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    memo text,
    "refType" text,
    "refId" text,
    posted boolean DEFAULT true NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: JournalLine; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."JournalLine" (
    id text NOT NULL,
    "journalId" text NOT NULL,
    "accountId" text NOT NULL,
    debit numeric(18,2) DEFAULT 0 NOT NULL,
    credit numeric(18,2) DEFAULT 0 NOT NULL,
    memo text
);


--
-- Name: Machine; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Machine" (
    id text NOT NULL,
    code text NOT NULL,
    name text NOT NULL,
    area text,
    status text DEFAULT 'RUNNING'::text NOT NULL,
    oee numeric(5,2) DEFAULT 0 NOT NULL
);


--
-- Name: MaintenanceOrder; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."MaintenanceOrder" (
    id text NOT NULL,
    number text NOT NULL,
    "machineId" text NOT NULL,
    type text DEFAULT 'PREVENTIVE'::text NOT NULL,
    status text DEFAULT 'OPEN'::text NOT NULL,
    "scheduledAt" timestamp(3) without time zone,
    technician text,
    note text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: MaterialIssue; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."MaterialIssue" (
    id text NOT NULL,
    number text NOT NULL,
    "woId" text NOT NULL,
    "totalCost" numeric(18,4) DEFAULT 0 NOT NULL,
    "issuedBy" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: MaterialIssueLine; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."MaterialIssueLine" (
    id text NOT NULL,
    "issueId" text NOT NULL,
    "productId" text NOT NULL,
    "batchNo" text NOT NULL,
    qty numeric(18,4) NOT NULL,
    "unitCost" numeric(18,4) DEFAULT 0 NOT NULL
);


--
-- Name: MpsEntry; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."MpsEntry" (
    id text NOT NULL,
    "productId" text NOT NULL,
    period text NOT NULL,
    "plannedQty" numeric(18,4) NOT NULL,
    source text DEFAULT 'MANUAL'::text NOT NULL,
    status text DEFAULT 'DRAFT'::text NOT NULL,
    "woGenerated" boolean DEFAULT false NOT NULL,
    "scheduledAt" timestamp(3) without time zone,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: NumberSequence; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."NumberSequence" (
    id text NOT NULL,
    key text NOT NULL,
    prefix text NOT NULL,
    "nextValue" integer DEFAULT 1 NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


--
-- Name: Payment; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Payment" (
    id text NOT NULL,
    number text NOT NULL,
    "invoiceId" text NOT NULL,
    amount numeric(18,2) NOT NULL,
    method text DEFAULT 'TRANSFER'::text NOT NULL,
    reference text,
    "paidAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: Payroll; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Payroll" (
    id text NOT NULL,
    number text NOT NULL,
    "employeeId" text NOT NULL,
    period text NOT NULL,
    base numeric(18,2) NOT NULL,
    overtime numeric(18,2) DEFAULT 0 NOT NULL,
    deductions numeric(18,2) DEFAULT 0 NOT NULL,
    net numeric(18,2) NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: Permission; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Permission" (
    id text NOT NULL,
    code text NOT NULL,
    module text NOT NULL,
    description text
);


--
-- Name: PriceTier; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."PriceTier" (
    id text NOT NULL,
    code text NOT NULL,
    name text NOT NULL,
    discount numeric(5,2) DEFAULT 0 NOT NULL
);


--
-- Name: PriceTierItem; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."PriceTierItem" (
    id text NOT NULL,
    "priceTierId" text NOT NULL,
    "productId" text NOT NULL,
    price numeric(18,2) NOT NULL
);


--
-- Name: Product; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Product" (
    id text NOT NULL,
    sku text NOT NULL,
    name text NOT NULL,
    type text NOT NULL,
    "categoryId" text,
    "uomId" text NOT NULL,
    "standardCost" numeric(18,4) DEFAULT 0 NOT NULL,
    "sellingPrice" numeric(18,2) DEFAULT 0 NOT NULL,
    "minStock" numeric(18,4) DEFAULT 0 NOT NULL,
    "shelfLifeDays" integer,
    "isHalal" boolean DEFAULT true NOT NULL,
    "isActive" boolean DEFAULT true NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: PurchaseOrder; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."PurchaseOrder" (
    id text NOT NULL,
    number text NOT NULL,
    "supplierId" text NOT NULL,
    status text DEFAULT 'DRAFT'::text NOT NULL,
    "orderDate" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "expectedDate" timestamp(3) without time zone,
    "taxRate" numeric(5,2) DEFAULT 11 NOT NULL,
    subtotal numeric(18,2) DEFAULT 0 NOT NULL,
    "taxAmount" numeric(18,2) DEFAULT 0 NOT NULL,
    total numeric(18,2) DEFAULT 0 NOT NULL,
    "approvedBy" text,
    note text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: PurchaseOrderLine; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."PurchaseOrderLine" (
    id text NOT NULL,
    "poId" text NOT NULL,
    "productId" text NOT NULL,
    qty numeric(18,4) NOT NULL,
    price numeric(18,4) NOT NULL,
    "qtyReceived" numeric(18,4) DEFAULT 0 NOT NULL
);


--
-- Name: PurchaseRequisition; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."PurchaseRequisition" (
    id text NOT NULL,
    number text NOT NULL,
    status text DEFAULT 'DRAFT'::text NOT NULL,
    source text DEFAULT 'MANUAL'::text NOT NULL,
    note text,
    "requestedBy" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: PurchaseRequisitionLine; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."PurchaseRequisitionLine" (
    id text NOT NULL,
    "prId" text NOT NULL,
    "productId" text NOT NULL,
    qty numeric(18,4) NOT NULL
);


--
-- Name: QcTest; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."QcTest" (
    id text NOT NULL,
    number text NOT NULL,
    "stockItemId" text,
    "testType" text NOT NULL,
    result text,
    ph numeric(5,2),
    viscosity numeric(8,2),
    verdict text DEFAULT 'PENDING'::text NOT NULL,
    inspector text,
    "testedAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: Quotation; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Quotation" (
    id text NOT NULL,
    number text NOT NULL,
    "customerId" text NOT NULL,
    status text DEFAULT 'DRAFT'::text NOT NULL,
    "validUntil" timestamp(3) without time zone,
    total numeric(18,2) DEFAULT 0 NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: QuotationLine; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."QuotationLine" (
    id text NOT NULL,
    "quoteId" text NOT NULL,
    "productId" text NOT NULL,
    qty numeric(18,4) NOT NULL,
    price numeric(18,2) NOT NULL
);


--
-- Name: RecallEvent; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."RecallEvent" (
    id text NOT NULL,
    number text NOT NULL,
    "batchNo" text NOT NULL,
    reason text NOT NULL,
    "isMock" boolean DEFAULT true NOT NULL,
    status text DEFAULT 'OPEN'::text NOT NULL,
    "affectedQty" numeric(18,4) DEFAULT 0 NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: Role; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Role" (
    id text NOT NULL,
    code text NOT NULL,
    name text NOT NULL,
    division text NOT NULL,
    description text,
    "isSystem" boolean DEFAULT false NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: RolePermission; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."RolePermission" (
    "roleId" text NOT NULL,
    "permissionId" text NOT NULL
);


--
-- Name: RoutingOperation; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."RoutingOperation" (
    id text NOT NULL,
    "bomId" text NOT NULL,
    seq integer NOT NULL,
    name text NOT NULL,
    "workCenterId" text NOT NULL,
    "minutesPerUnit" numeric(10,4) DEFAULT 0 NOT NULL,
    "setupMins" integer DEFAULT 0 NOT NULL
);


--
-- Name: SalesOrder; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."SalesOrder" (
    id text NOT NULL,
    number text NOT NULL,
    "customerId" text NOT NULL,
    status text DEFAULT 'DRAFT'::text NOT NULL,
    "orderDate" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "taxRate" numeric(5,2) DEFAULT 11 NOT NULL,
    subtotal numeric(18,2) DEFAULT 0 NOT NULL,
    discount numeric(18,2) DEFAULT 0 NOT NULL,
    "taxAmount" numeric(18,2) DEFAULT 0 NOT NULL,
    total numeric(18,2) DEFAULT 0 NOT NULL,
    note text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: SalesOrderLine; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."SalesOrderLine" (
    id text NOT NULL,
    "soId" text NOT NULL,
    "productId" text NOT NULL,
    qty numeric(18,4) NOT NULL,
    price numeric(18,2) NOT NULL
);


--
-- Name: Setting; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Setting" (
    id text NOT NULL,
    key text NOT NULL,
    value jsonb NOT NULL
);


--
-- Name: Shipment; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Shipment" (
    id text NOT NULL,
    number text NOT NULL,
    "soId" text,
    "vehicleId" text,
    route text,
    status text DEFAULT 'PLANNED'::text NOT NULL,
    "tollCost" numeric(12,2) DEFAULT 0 NOT NULL,
    driver text,
    "dispatchedAt" timestamp(3) without time zone,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: StockItem; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."StockItem" (
    id text NOT NULL,
    "productId" text NOT NULL,
    "warehouseId" text NOT NULL,
    "locationId" text,
    "batchNo" text NOT NULL,
    "lotNo" text,
    qty numeric(18,4) NOT NULL,
    "unitCost" numeric(18,4) DEFAULT 0 NOT NULL,
    "expiryDate" timestamp(3) without time zone,
    "qcStatus" text DEFAULT 'QUARANTINE'::text NOT NULL,
    "receivedAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: StockMovement; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."StockMovement" (
    id text NOT NULL,
    "stockItemId" text,
    "warehouseId" text NOT NULL,
    type text NOT NULL,
    qty numeric(18,4) NOT NULL,
    "refType" text,
    "refId" text,
    note text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: StockOpname; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."StockOpname" (
    id text NOT NULL,
    number text NOT NULL,
    "warehouseId" text NOT NULL,
    status text DEFAULT 'DRAFT'::text NOT NULL,
    note text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: Supplier; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Supplier" (
    id text NOT NULL,
    code text NOT NULL,
    name text NOT NULL,
    "contactName" text,
    phone text,
    email text,
    address text,
    rating numeric(4,2) DEFAULT 0 NOT NULL,
    "isActive" boolean DEFAULT true NOT NULL
);


--
-- Name: SupplierEvaluation; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."SupplierEvaluation" (
    id text NOT NULL,
    "supplierId" text NOT NULL,
    period text NOT NULL,
    "qualityScore" numeric(4,2) NOT NULL,
    "deliveryScore" numeric(4,2) NOT NULL,
    "priceScore" numeric(4,2) NOT NULL,
    note text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: Uom; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Uom" (
    id text NOT NULL,
    code text NOT NULL,
    name text NOT NULL
);


--
-- Name: User; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."User" (
    id text NOT NULL,
    username text NOT NULL,
    email text,
    "fullName" text NOT NULL,
    phone text,
    "position" text,
    "photoUrl" text,
    "passwordHash" text NOT NULL,
    "isActive" boolean DEFAULT true NOT NULL,
    "roleId" text NOT NULL,
    "departmentId" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


--
-- Name: Vehicle; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Vehicle" (
    id text NOT NULL,
    plate text NOT NULL,
    model text,
    "capacityKg" numeric(12,2) DEFAULT 0 NOT NULL,
    status text DEFAULT 'AVAILABLE'::text NOT NULL
);


--
-- Name: Warehouse; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Warehouse" (
    id text NOT NULL,
    code text NOT NULL,
    name text NOT NULL,
    type text DEFAULT 'GENERAL'::text NOT NULL,
    address text,
    "isActive" boolean DEFAULT true NOT NULL
);


--
-- Name: WasteLog; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."WasteLog" (
    id text NOT NULL,
    number text NOT NULL,
    type text NOT NULL,
    volume numeric(12,2) NOT NULL,
    unit text DEFAULT 'KG'::text NOT NULL,
    treatment text,
    "loggedAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: WorkCenter; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."WorkCenter" (
    id text NOT NULL,
    code text NOT NULL,
    name text NOT NULL,
    "machineId" text,
    "dailyCapacityMins" integer DEFAULT 480 NOT NULL,
    "costPerHour" numeric(18,2) DEFAULT 0 NOT NULL,
    "isActive" boolean DEFAULT true NOT NULL,
    efficiency integer DEFAULT 100 NOT NULL,
    "minsPerShift" integer DEFAULT 480 NOT NULL,
    "shiftStartHour" integer DEFAULT 7 NOT NULL,
    "shiftsPerDay" integer DEFAULT 1 NOT NULL
);


--
-- Name: WorkOrder; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."WorkOrder" (
    id text NOT NULL,
    number text NOT NULL,
    "bomId" text NOT NULL,
    "productId" text NOT NULL,
    "plannedQty" numeric(18,4) NOT NULL,
    "producedQty" numeric(18,4) DEFAULT 0 NOT NULL,
    "scrapQty" numeric(18,4) DEFAULT 0 NOT NULL,
    status text DEFAULT 'PLANNED'::text NOT NULL,
    "batchNo" text,
    "scheduledAt" timestamp(3) without time zone,
    "materialCost" numeric(18,4) DEFAULT 0 NOT NULL,
    "totalCost" numeric(18,4) DEFAULT 0 NOT NULL,
    "unitCost" numeric(18,4) DEFAULT 0 NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "materialsIssued" boolean DEFAULT false NOT NULL
);


--
-- Name: WorkOrderOperation; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."WorkOrderOperation" (
    id text NOT NULL,
    "woId" text NOT NULL,
    seq integer NOT NULL,
    name text NOT NULL,
    "workCenterId" text,
    status text DEFAULT 'PENDING'::text NOT NULL,
    "plannedMins" integer DEFAULT 0 NOT NULL,
    "completedQty" numeric(18,4) DEFAULT 0 NOT NULL,
    operator text,
    "startedAt" timestamp(3) without time zone,
    "finishedAt" timestamp(3) without time zone,
    "scheduledEnd" timestamp(3) without time zone,
    "scheduledStart" timestamp(3) without time zone
);


--
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


--
-- Name: Account Account_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Account"
    ADD CONSTRAINT "Account_pkey" PRIMARY KEY (id);


--
-- Name: Attendance Attendance_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Attendance"
    ADD CONSTRAINT "Attendance_pkey" PRIMARY KEY (id);


--
-- Name: AuditLog AuditLog_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AuditLog"
    ADD CONSTRAINT "AuditLog_pkey" PRIMARY KEY (id);


--
-- Name: BinLocation BinLocation_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."BinLocation"
    ADD CONSTRAINT "BinLocation_pkey" PRIMARY KEY (id);


--
-- Name: BomLine BomLine_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."BomLine"
    ADD CONSTRAINT "BomLine_pkey" PRIMARY KEY (id);


--
-- Name: Bom Bom_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Bom"
    ADD CONSTRAINT "Bom_pkey" PRIMARY KEY (id);


--
-- Name: Category Category_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Category"
    ADD CONSTRAINT "Category_pkey" PRIMARY KEY (id);


--
-- Name: Complaint Complaint_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Complaint"
    ADD CONSTRAINT "Complaint_pkey" PRIMARY KEY (id);


--
-- Name: ComplianceDoc ComplianceDoc_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."ComplianceDoc"
    ADD CONSTRAINT "ComplianceDoc_pkey" PRIMARY KEY (id);


--
-- Name: CrmContact CrmContact_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."CrmContact"
    ADD CONSTRAINT "CrmContact_pkey" PRIMARY KEY (id);


--
-- Name: CrmInteraction CrmInteraction_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."CrmInteraction"
    ADD CONSTRAINT "CrmInteraction_pkey" PRIMARY KEY (id);


--
-- Name: Customer Customer_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Customer"
    ADD CONSTRAINT "Customer_pkey" PRIMARY KEY (id);


--
-- Name: Department Department_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Department"
    ADD CONSTRAINT "Department_pkey" PRIMARY KEY (id);


--
-- Name: Employee Employee_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Employee"
    ADD CONSTRAINT "Employee_pkey" PRIMARY KEY (id);


--
-- Name: Forecast Forecast_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Forecast"
    ADD CONSTRAINT "Forecast_pkey" PRIMARY KEY (id);


--
-- Name: FormulationLine FormulationLine_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."FormulationLine"
    ADD CONSTRAINT "FormulationLine_pkey" PRIMARY KEY (id);


--
-- Name: Formulation Formulation_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Formulation"
    ADD CONSTRAINT "Formulation_pkey" PRIMARY KEY (id);


--
-- Name: FuelLog FuelLog_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."FuelLog"
    ADD CONSTRAINT "FuelLog_pkey" PRIMARY KEY (id);


--
-- Name: GoodsReceiptLine GoodsReceiptLine_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."GoodsReceiptLine"
    ADD CONSTRAINT "GoodsReceiptLine_pkey" PRIMARY KEY (id);


--
-- Name: GoodsReceipt GoodsReceipt_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."GoodsReceipt"
    ADD CONSTRAINT "GoodsReceipt_pkey" PRIMARY KEY (id);


--
-- Name: Holiday Holiday_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Holiday"
    ADD CONSTRAINT "Holiday_pkey" PRIMARY KEY (id);


--
-- Name: Invoice Invoice_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Invoice"
    ADD CONSTRAINT "Invoice_pkey" PRIMARY KEY (id);


--
-- Name: JournalEntry JournalEntry_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."JournalEntry"
    ADD CONSTRAINT "JournalEntry_pkey" PRIMARY KEY (id);


--
-- Name: JournalLine JournalLine_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."JournalLine"
    ADD CONSTRAINT "JournalLine_pkey" PRIMARY KEY (id);


--
-- Name: Machine Machine_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Machine"
    ADD CONSTRAINT "Machine_pkey" PRIMARY KEY (id);


--
-- Name: MaintenanceOrder MaintenanceOrder_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."MaintenanceOrder"
    ADD CONSTRAINT "MaintenanceOrder_pkey" PRIMARY KEY (id);


--
-- Name: MaterialIssueLine MaterialIssueLine_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."MaterialIssueLine"
    ADD CONSTRAINT "MaterialIssueLine_pkey" PRIMARY KEY (id);


--
-- Name: MaterialIssue MaterialIssue_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."MaterialIssue"
    ADD CONSTRAINT "MaterialIssue_pkey" PRIMARY KEY (id);


--
-- Name: MpsEntry MpsEntry_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."MpsEntry"
    ADD CONSTRAINT "MpsEntry_pkey" PRIMARY KEY (id);


--
-- Name: NumberSequence NumberSequence_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."NumberSequence"
    ADD CONSTRAINT "NumberSequence_pkey" PRIMARY KEY (id);


--
-- Name: Payment Payment_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Payment"
    ADD CONSTRAINT "Payment_pkey" PRIMARY KEY (id);


--
-- Name: Payroll Payroll_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Payroll"
    ADD CONSTRAINT "Payroll_pkey" PRIMARY KEY (id);


--
-- Name: Permission Permission_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Permission"
    ADD CONSTRAINT "Permission_pkey" PRIMARY KEY (id);


--
-- Name: PriceTierItem PriceTierItem_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."PriceTierItem"
    ADD CONSTRAINT "PriceTierItem_pkey" PRIMARY KEY (id);


--
-- Name: PriceTier PriceTier_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."PriceTier"
    ADD CONSTRAINT "PriceTier_pkey" PRIMARY KEY (id);


--
-- Name: Product Product_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Product"
    ADD CONSTRAINT "Product_pkey" PRIMARY KEY (id);


--
-- Name: PurchaseOrderLine PurchaseOrderLine_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."PurchaseOrderLine"
    ADD CONSTRAINT "PurchaseOrderLine_pkey" PRIMARY KEY (id);


--
-- Name: PurchaseOrder PurchaseOrder_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."PurchaseOrder"
    ADD CONSTRAINT "PurchaseOrder_pkey" PRIMARY KEY (id);


--
-- Name: PurchaseRequisitionLine PurchaseRequisitionLine_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."PurchaseRequisitionLine"
    ADD CONSTRAINT "PurchaseRequisitionLine_pkey" PRIMARY KEY (id);


--
-- Name: PurchaseRequisition PurchaseRequisition_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."PurchaseRequisition"
    ADD CONSTRAINT "PurchaseRequisition_pkey" PRIMARY KEY (id);


--
-- Name: QcTest QcTest_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."QcTest"
    ADD CONSTRAINT "QcTest_pkey" PRIMARY KEY (id);


--
-- Name: QuotationLine QuotationLine_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."QuotationLine"
    ADD CONSTRAINT "QuotationLine_pkey" PRIMARY KEY (id);


--
-- Name: Quotation Quotation_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Quotation"
    ADD CONSTRAINT "Quotation_pkey" PRIMARY KEY (id);


--
-- Name: RecallEvent RecallEvent_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."RecallEvent"
    ADD CONSTRAINT "RecallEvent_pkey" PRIMARY KEY (id);


--
-- Name: RolePermission RolePermission_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."RolePermission"
    ADD CONSTRAINT "RolePermission_pkey" PRIMARY KEY ("roleId", "permissionId");


--
-- Name: Role Role_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Role"
    ADD CONSTRAINT "Role_pkey" PRIMARY KEY (id);


--
-- Name: RoutingOperation RoutingOperation_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."RoutingOperation"
    ADD CONSTRAINT "RoutingOperation_pkey" PRIMARY KEY (id);


--
-- Name: SalesOrderLine SalesOrderLine_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."SalesOrderLine"
    ADD CONSTRAINT "SalesOrderLine_pkey" PRIMARY KEY (id);


--
-- Name: SalesOrder SalesOrder_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."SalesOrder"
    ADD CONSTRAINT "SalesOrder_pkey" PRIMARY KEY (id);


--
-- Name: Setting Setting_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Setting"
    ADD CONSTRAINT "Setting_pkey" PRIMARY KEY (id);


--
-- Name: Shipment Shipment_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Shipment"
    ADD CONSTRAINT "Shipment_pkey" PRIMARY KEY (id);


--
-- Name: StockItem StockItem_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."StockItem"
    ADD CONSTRAINT "StockItem_pkey" PRIMARY KEY (id);


--
-- Name: StockMovement StockMovement_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."StockMovement"
    ADD CONSTRAINT "StockMovement_pkey" PRIMARY KEY (id);


--
-- Name: StockOpname StockOpname_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."StockOpname"
    ADD CONSTRAINT "StockOpname_pkey" PRIMARY KEY (id);


--
-- Name: SupplierEvaluation SupplierEvaluation_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."SupplierEvaluation"
    ADD CONSTRAINT "SupplierEvaluation_pkey" PRIMARY KEY (id);


--
-- Name: Supplier Supplier_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Supplier"
    ADD CONSTRAINT "Supplier_pkey" PRIMARY KEY (id);


--
-- Name: Uom Uom_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Uom"
    ADD CONSTRAINT "Uom_pkey" PRIMARY KEY (id);


--
-- Name: User User_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."User"
    ADD CONSTRAINT "User_pkey" PRIMARY KEY (id);


--
-- Name: Vehicle Vehicle_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Vehicle"
    ADD CONSTRAINT "Vehicle_pkey" PRIMARY KEY (id);


--
-- Name: Warehouse Warehouse_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Warehouse"
    ADD CONSTRAINT "Warehouse_pkey" PRIMARY KEY (id);


--
-- Name: WasteLog WasteLog_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."WasteLog"
    ADD CONSTRAINT "WasteLog_pkey" PRIMARY KEY (id);


--
-- Name: WorkCenter WorkCenter_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."WorkCenter"
    ADD CONSTRAINT "WorkCenter_pkey" PRIMARY KEY (id);


--
-- Name: WorkOrderOperation WorkOrderOperation_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."WorkOrderOperation"
    ADD CONSTRAINT "WorkOrderOperation_pkey" PRIMARY KEY (id);


--
-- Name: WorkOrder WorkOrder_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."WorkOrder"
    ADD CONSTRAINT "WorkOrder_pkey" PRIMARY KEY (id);


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: Account_code_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Account_code_key" ON public."Account" USING btree (code);


--
-- Name: AuditLog_entity_entityId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "AuditLog_entity_entityId_idx" ON public."AuditLog" USING btree (entity, "entityId");


--
-- Name: BinLocation_warehouseId_code_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "BinLocation_warehouseId_code_key" ON public."BinLocation" USING btree ("warehouseId", code);


--
-- Name: Bom_code_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Bom_code_key" ON public."Bom" USING btree (code);


--
-- Name: Category_name_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Category_name_key" ON public."Category" USING btree (name);


--
-- Name: Complaint_number_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Complaint_number_key" ON public."Complaint" USING btree (number);


--
-- Name: ComplianceDoc_code_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "ComplianceDoc_code_key" ON public."ComplianceDoc" USING btree (code);


--
-- Name: Customer_code_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Customer_code_key" ON public."Customer" USING btree (code);


--
-- Name: Department_code_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Department_code_key" ON public."Department" USING btree (code);


--
-- Name: Employee_code_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Employee_code_key" ON public."Employee" USING btree (code);


--
-- Name: Forecast_productId_period_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Forecast_productId_period_key" ON public."Forecast" USING btree ("productId", period);


--
-- Name: Formulation_code_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Formulation_code_key" ON public."Formulation" USING btree (code);


--
-- Name: GoodsReceipt_number_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "GoodsReceipt_number_key" ON public."GoodsReceipt" USING btree (number);


--
-- Name: Holiday_date_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Holiday_date_key" ON public."Holiday" USING btree (date);


--
-- Name: Invoice_flipBillId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "Invoice_flipBillId_idx" ON public."Invoice" USING btree ("flipBillId");


--
-- Name: Invoice_number_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Invoice_number_key" ON public."Invoice" USING btree (number);


--
-- Name: JournalEntry_number_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "JournalEntry_number_key" ON public."JournalEntry" USING btree (number);


--
-- Name: Machine_code_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Machine_code_key" ON public."Machine" USING btree (code);


--
-- Name: MaintenanceOrder_number_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "MaintenanceOrder_number_key" ON public."MaintenanceOrder" USING btree (number);


--
-- Name: MaterialIssue_number_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "MaterialIssue_number_key" ON public."MaterialIssue" USING btree (number);


--
-- Name: MpsEntry_productId_period_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "MpsEntry_productId_period_key" ON public."MpsEntry" USING btree ("productId", period);


--
-- Name: NumberSequence_key_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "NumberSequence_key_key" ON public."NumberSequence" USING btree (key);


--
-- Name: Payment_number_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Payment_number_key" ON public."Payment" USING btree (number);


--
-- Name: Payroll_number_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Payroll_number_key" ON public."Payroll" USING btree (number);


--
-- Name: Permission_code_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Permission_code_key" ON public."Permission" USING btree (code);


--
-- Name: PriceTier_code_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "PriceTier_code_key" ON public."PriceTier" USING btree (code);


--
-- Name: Product_sku_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Product_sku_key" ON public."Product" USING btree (sku);


--
-- Name: PurchaseOrder_number_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "PurchaseOrder_number_key" ON public."PurchaseOrder" USING btree (number);


--
-- Name: PurchaseRequisition_number_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "PurchaseRequisition_number_key" ON public."PurchaseRequisition" USING btree (number);


--
-- Name: QcTest_number_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "QcTest_number_key" ON public."QcTest" USING btree (number);


--
-- Name: Quotation_number_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Quotation_number_key" ON public."Quotation" USING btree (number);


--
-- Name: RecallEvent_number_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "RecallEvent_number_key" ON public."RecallEvent" USING btree (number);


--
-- Name: Role_code_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Role_code_key" ON public."Role" USING btree (code);


--
-- Name: RoutingOperation_bomId_seq_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "RoutingOperation_bomId_seq_key" ON public."RoutingOperation" USING btree ("bomId", seq);


--
-- Name: SalesOrder_number_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "SalesOrder_number_key" ON public."SalesOrder" USING btree (number);


--
-- Name: Setting_key_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Setting_key_key" ON public."Setting" USING btree (key);


--
-- Name: Shipment_number_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Shipment_number_key" ON public."Shipment" USING btree (number);


--
-- Name: StockItem_batchNo_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "StockItem_batchNo_idx" ON public."StockItem" USING btree ("batchNo");


--
-- Name: StockItem_productId_qcStatus_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "StockItem_productId_qcStatus_idx" ON public."StockItem" USING btree ("productId", "qcStatus");


--
-- Name: StockMovement_type_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "StockMovement_type_idx" ON public."StockMovement" USING btree (type);


--
-- Name: StockOpname_number_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "StockOpname_number_key" ON public."StockOpname" USING btree (number);


--
-- Name: Supplier_code_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Supplier_code_key" ON public."Supplier" USING btree (code);


--
-- Name: Uom_code_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Uom_code_key" ON public."Uom" USING btree (code);


--
-- Name: User_email_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "User_email_key" ON public."User" USING btree (email);


--
-- Name: User_username_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "User_username_key" ON public."User" USING btree (username);


--
-- Name: Vehicle_plate_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Vehicle_plate_key" ON public."Vehicle" USING btree (plate);


--
-- Name: Warehouse_code_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Warehouse_code_key" ON public."Warehouse" USING btree (code);


--
-- Name: WasteLog_number_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "WasteLog_number_key" ON public."WasteLog" USING btree (number);


--
-- Name: WorkCenter_code_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "WorkCenter_code_key" ON public."WorkCenter" USING btree (code);


--
-- Name: WorkOrderOperation_woId_seq_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "WorkOrderOperation_woId_seq_key" ON public."WorkOrderOperation" USING btree ("woId", seq);


--
-- Name: WorkOrder_number_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "WorkOrder_number_key" ON public."WorkOrder" USING btree (number);


--
-- Name: Attendance Attendance_employeeId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Attendance"
    ADD CONSTRAINT "Attendance_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES public."Employee"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: AuditLog AuditLog_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."AuditLog"
    ADD CONSTRAINT "AuditLog_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: BinLocation BinLocation_warehouseId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."BinLocation"
    ADD CONSTRAINT "BinLocation_warehouseId_fkey" FOREIGN KEY ("warehouseId") REFERENCES public."Warehouse"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: BomLine BomLine_bomId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."BomLine"
    ADD CONSTRAINT "BomLine_bomId_fkey" FOREIGN KEY ("bomId") REFERENCES public."Bom"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: BomLine BomLine_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."BomLine"
    ADD CONSTRAINT "BomLine_productId_fkey" FOREIGN KEY ("productId") REFERENCES public."Product"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Bom Bom_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Bom"
    ADD CONSTRAINT "Bom_productId_fkey" FOREIGN KEY ("productId") REFERENCES public."Product"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Complaint Complaint_customerId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Complaint"
    ADD CONSTRAINT "Complaint_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES public."Customer"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: CrmContact CrmContact_customerId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."CrmContact"
    ADD CONSTRAINT "CrmContact_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES public."Customer"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: CrmInteraction CrmInteraction_contactId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."CrmInteraction"
    ADD CONSTRAINT "CrmInteraction_contactId_fkey" FOREIGN KEY ("contactId") REFERENCES public."CrmContact"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Customer Customer_priceTierId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Customer"
    ADD CONSTRAINT "Customer_priceTierId_fkey" FOREIGN KEY ("priceTierId") REFERENCES public."PriceTier"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Employee Employee_departmentId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Employee"
    ADD CONSTRAINT "Employee_departmentId_fkey" FOREIGN KEY ("departmentId") REFERENCES public."Department"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Forecast Forecast_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Forecast"
    ADD CONSTRAINT "Forecast_productId_fkey" FOREIGN KEY ("productId") REFERENCES public."Product"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: FormulationLine FormulationLine_formulationId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."FormulationLine"
    ADD CONSTRAINT "FormulationLine_formulationId_fkey" FOREIGN KEY ("formulationId") REFERENCES public."Formulation"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: FormulationLine FormulationLine_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."FormulationLine"
    ADD CONSTRAINT "FormulationLine_productId_fkey" FOREIGN KEY ("productId") REFERENCES public."Product"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: FuelLog FuelLog_vehicleId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."FuelLog"
    ADD CONSTRAINT "FuelLog_vehicleId_fkey" FOREIGN KEY ("vehicleId") REFERENCES public."Vehicle"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: GoodsReceiptLine GoodsReceiptLine_grnId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."GoodsReceiptLine"
    ADD CONSTRAINT "GoodsReceiptLine_grnId_fkey" FOREIGN KEY ("grnId") REFERENCES public."GoodsReceipt"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: GoodsReceiptLine GoodsReceiptLine_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."GoodsReceiptLine"
    ADD CONSTRAINT "GoodsReceiptLine_productId_fkey" FOREIGN KEY ("productId") REFERENCES public."Product"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: GoodsReceipt GoodsReceipt_poId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."GoodsReceipt"
    ADD CONSTRAINT "GoodsReceipt_poId_fkey" FOREIGN KEY ("poId") REFERENCES public."PurchaseOrder"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Invoice Invoice_customerId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Invoice"
    ADD CONSTRAINT "Invoice_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES public."Customer"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Invoice Invoice_soId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Invoice"
    ADD CONSTRAINT "Invoice_soId_fkey" FOREIGN KEY ("soId") REFERENCES public."SalesOrder"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: JournalLine JournalLine_accountId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."JournalLine"
    ADD CONSTRAINT "JournalLine_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES public."Account"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: JournalLine JournalLine_journalId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."JournalLine"
    ADD CONSTRAINT "JournalLine_journalId_fkey" FOREIGN KEY ("journalId") REFERENCES public."JournalEntry"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: MaintenanceOrder MaintenanceOrder_machineId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."MaintenanceOrder"
    ADD CONSTRAINT "MaintenanceOrder_machineId_fkey" FOREIGN KEY ("machineId") REFERENCES public."Machine"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: MaterialIssueLine MaterialIssueLine_issueId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."MaterialIssueLine"
    ADD CONSTRAINT "MaterialIssueLine_issueId_fkey" FOREIGN KEY ("issueId") REFERENCES public."MaterialIssue"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: MaterialIssueLine MaterialIssueLine_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."MaterialIssueLine"
    ADD CONSTRAINT "MaterialIssueLine_productId_fkey" FOREIGN KEY ("productId") REFERENCES public."Product"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: MaterialIssue MaterialIssue_woId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."MaterialIssue"
    ADD CONSTRAINT "MaterialIssue_woId_fkey" FOREIGN KEY ("woId") REFERENCES public."WorkOrder"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: MpsEntry MpsEntry_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."MpsEntry"
    ADD CONSTRAINT "MpsEntry_productId_fkey" FOREIGN KEY ("productId") REFERENCES public."Product"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Payment Payment_invoiceId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Payment"
    ADD CONSTRAINT "Payment_invoiceId_fkey" FOREIGN KEY ("invoiceId") REFERENCES public."Invoice"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Payroll Payroll_employeeId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Payroll"
    ADD CONSTRAINT "Payroll_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES public."Employee"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: PriceTierItem PriceTierItem_priceTierId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."PriceTierItem"
    ADD CONSTRAINT "PriceTierItem_priceTierId_fkey" FOREIGN KEY ("priceTierId") REFERENCES public."PriceTier"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: PriceTierItem PriceTierItem_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."PriceTierItem"
    ADD CONSTRAINT "PriceTierItem_productId_fkey" FOREIGN KEY ("productId") REFERENCES public."Product"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Product Product_categoryId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Product"
    ADD CONSTRAINT "Product_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES public."Category"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Product Product_uomId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Product"
    ADD CONSTRAINT "Product_uomId_fkey" FOREIGN KEY ("uomId") REFERENCES public."Uom"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: PurchaseOrderLine PurchaseOrderLine_poId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."PurchaseOrderLine"
    ADD CONSTRAINT "PurchaseOrderLine_poId_fkey" FOREIGN KEY ("poId") REFERENCES public."PurchaseOrder"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: PurchaseOrderLine PurchaseOrderLine_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."PurchaseOrderLine"
    ADD CONSTRAINT "PurchaseOrderLine_productId_fkey" FOREIGN KEY ("productId") REFERENCES public."Product"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: PurchaseOrder PurchaseOrder_supplierId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."PurchaseOrder"
    ADD CONSTRAINT "PurchaseOrder_supplierId_fkey" FOREIGN KEY ("supplierId") REFERENCES public."Supplier"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: PurchaseRequisitionLine PurchaseRequisitionLine_prId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."PurchaseRequisitionLine"
    ADD CONSTRAINT "PurchaseRequisitionLine_prId_fkey" FOREIGN KEY ("prId") REFERENCES public."PurchaseRequisition"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: PurchaseRequisitionLine PurchaseRequisitionLine_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."PurchaseRequisitionLine"
    ADD CONSTRAINT "PurchaseRequisitionLine_productId_fkey" FOREIGN KEY ("productId") REFERENCES public."Product"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: QcTest QcTest_stockItemId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."QcTest"
    ADD CONSTRAINT "QcTest_stockItemId_fkey" FOREIGN KEY ("stockItemId") REFERENCES public."StockItem"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: QuotationLine QuotationLine_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."QuotationLine"
    ADD CONSTRAINT "QuotationLine_productId_fkey" FOREIGN KEY ("productId") REFERENCES public."Product"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: QuotationLine QuotationLine_quoteId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."QuotationLine"
    ADD CONSTRAINT "QuotationLine_quoteId_fkey" FOREIGN KEY ("quoteId") REFERENCES public."Quotation"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Quotation Quotation_customerId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Quotation"
    ADD CONSTRAINT "Quotation_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES public."Customer"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: RolePermission RolePermission_permissionId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."RolePermission"
    ADD CONSTRAINT "RolePermission_permissionId_fkey" FOREIGN KEY ("permissionId") REFERENCES public."Permission"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: RolePermission RolePermission_roleId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."RolePermission"
    ADD CONSTRAINT "RolePermission_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES public."Role"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: RoutingOperation RoutingOperation_bomId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."RoutingOperation"
    ADD CONSTRAINT "RoutingOperation_bomId_fkey" FOREIGN KEY ("bomId") REFERENCES public."Bom"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: RoutingOperation RoutingOperation_workCenterId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."RoutingOperation"
    ADD CONSTRAINT "RoutingOperation_workCenterId_fkey" FOREIGN KEY ("workCenterId") REFERENCES public."WorkCenter"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: SalesOrderLine SalesOrderLine_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."SalesOrderLine"
    ADD CONSTRAINT "SalesOrderLine_productId_fkey" FOREIGN KEY ("productId") REFERENCES public."Product"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: SalesOrderLine SalesOrderLine_soId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."SalesOrderLine"
    ADD CONSTRAINT "SalesOrderLine_soId_fkey" FOREIGN KEY ("soId") REFERENCES public."SalesOrder"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: SalesOrder SalesOrder_customerId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."SalesOrder"
    ADD CONSTRAINT "SalesOrder_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES public."Customer"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Shipment Shipment_soId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Shipment"
    ADD CONSTRAINT "Shipment_soId_fkey" FOREIGN KEY ("soId") REFERENCES public."SalesOrder"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Shipment Shipment_vehicleId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Shipment"
    ADD CONSTRAINT "Shipment_vehicleId_fkey" FOREIGN KEY ("vehicleId") REFERENCES public."Vehicle"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: StockItem StockItem_locationId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."StockItem"
    ADD CONSTRAINT "StockItem_locationId_fkey" FOREIGN KEY ("locationId") REFERENCES public."BinLocation"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: StockItem StockItem_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."StockItem"
    ADD CONSTRAINT "StockItem_productId_fkey" FOREIGN KEY ("productId") REFERENCES public."Product"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: StockItem StockItem_warehouseId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."StockItem"
    ADD CONSTRAINT "StockItem_warehouseId_fkey" FOREIGN KEY ("warehouseId") REFERENCES public."Warehouse"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: StockMovement StockMovement_stockItemId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."StockMovement"
    ADD CONSTRAINT "StockMovement_stockItemId_fkey" FOREIGN KEY ("stockItemId") REFERENCES public."StockItem"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: StockMovement StockMovement_warehouseId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."StockMovement"
    ADD CONSTRAINT "StockMovement_warehouseId_fkey" FOREIGN KEY ("warehouseId") REFERENCES public."Warehouse"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: SupplierEvaluation SupplierEvaluation_supplierId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."SupplierEvaluation"
    ADD CONSTRAINT "SupplierEvaluation_supplierId_fkey" FOREIGN KEY ("supplierId") REFERENCES public."Supplier"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: User User_departmentId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."User"
    ADD CONSTRAINT "User_departmentId_fkey" FOREIGN KEY ("departmentId") REFERENCES public."Department"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: User User_roleId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."User"
    ADD CONSTRAINT "User_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES public."Role"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: WorkCenter WorkCenter_machineId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."WorkCenter"
    ADD CONSTRAINT "WorkCenter_machineId_fkey" FOREIGN KEY ("machineId") REFERENCES public."Machine"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: WorkOrderOperation WorkOrderOperation_woId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."WorkOrderOperation"
    ADD CONSTRAINT "WorkOrderOperation_woId_fkey" FOREIGN KEY ("woId") REFERENCES public."WorkOrder"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: WorkOrderOperation WorkOrderOperation_workCenterId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."WorkOrderOperation"
    ADD CONSTRAINT "WorkOrderOperation_workCenterId_fkey" FOREIGN KEY ("workCenterId") REFERENCES public."WorkCenter"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: WorkOrder WorkOrder_bomId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."WorkOrder"
    ADD CONSTRAINT "WorkOrder_bomId_fkey" FOREIGN KEY ("bomId") REFERENCES public."Bom"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: WorkOrder WorkOrder_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."WorkOrder"
    ADD CONSTRAINT "WorkOrder_productId_fkey" FOREIGN KEY ("productId") REFERENCES public."Product"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- PostgreSQL database dump complete
--

