#!/usr/bin/env bash
# Jalankan backend + frontend ERP KOKITA untuk development.
set -e
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
export PATH="/Library/PostgreSQL/16/bin:$PATH"

echo "🌶️  ERP KOKITA — dev startup"

# Pastikan database ada
psql "postgresql://postgres@localhost:5432/postgres" -tc "SELECT 1 FROM pg_database WHERE datname='erp_kokita_db'" | grep -q 1 || \
  psql "postgresql://postgres@localhost:5432/postgres" -c "CREATE DATABASE erp_kokita_db;"

# Backend
if [ ! -d "$ROOT/backend/node_modules" ]; then
  echo "==> Installing backend deps..."; (cd "$ROOT/backend" && npm install)
fi
echo "==> Prisma generate + migrate + seed..."
(cd "$ROOT/backend" && npx prisma generate && npx prisma migrate deploy && npm run db:seed) || \
  (cd "$ROOT/backend" && npx prisma migrate dev --name init && npm run db:seed)

# Frontend
if [ ! -d "$ROOT/frontend/node_modules" ]; then
  echo "==> Installing frontend deps..."; (cd "$ROOT/frontend" && npm install)
fi

echo "==> Starting backend (:5002) and frontend (:5174)..."
(cd "$ROOT/backend" && npm run dev) &
BACK_PID=$!
(cd "$ROOT/frontend" && npm run dev) &
FRONT_PID=$!

trap "kill $BACK_PID $FRONT_PID 2>/dev/null" EXIT
echo "==> Web:  http://localhost:5174   API: http://localhost:5002"
echo "==> Login: admin / admin123"
wait
