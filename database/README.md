# Database — ERP KOKITA (PostgreSQL 16)

Sumber kebenaran skema ada di **Prisma** (`backend/prisma/schema.prisma` + `backend/prisma/migrations/`).
Data awal dihasilkan oleh **seed** (`backend/prisma/seed.ts` + `backend/scripts/seed-ppc.ts`).

Folder ini berisi dump untuk kemudahan:

| File | Isi |
|------|-----|
| `schema.sql` | Struktur tabel lengkap (`pg_dump --schema-only`) |
| `seed-data.sql` | Data demo lengkap (`pg_dump --data-only`), termasuk 20 role, 148 permission, master data F&B KOKITA |

> Catatan keamanan: dump ini **tidak** mengandung secret. Kredensial Flip dibaca dari
> environment (`deploy/flip.env`), bukan dari database. Password user berupa hash bcrypt
> (login demo: `admin` / `admin123`).

## Cara pakai cepat (disarankan: lewat Prisma)
```bash
cd backend
cp .env.example .env          # sesuaikan DATABASE_URL
npx prisma migrate deploy      # buat skema
npm run db:seed                # data inti
npx tsx scripts/seed-ppc.ts    # data PPIC (work center, routing, kalender)
```

## Atau restore langsung dari dump
```bash
createdb erp_kokita_db
psql erp_kokita_db < database/schema.sql
psql erp_kokita_db < database/seed-data.sql
```
