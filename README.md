<<<<<<< HEAD
# Bubble PC Shop Monorepo

Modernes E-Commerce Setup fuer PC Komponenten und Reinigungsutensilien.

## Struktur
- `apps/web` Next.js App Router + Tailwind + framer-motion
- `apps/api` FastAPI REST API
- `packages/shared` gemeinsame Types und Zod Schemas
- `supabase` SQL Schema, Policies, Seed

## Lokales Setup

### 1) Install
```bash
pnpm install
```

### 2) Frontend starten
```bash
pnpm dev:web
```
Frontend laeuft auf `http://localhost:3000`.

### 3) Backend starten
```bash
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r apps/api/requirements.txt
uvicorn apps.api.main:app --reload --port 8000
```
Backend laeuft auf `http://localhost:8000`.

## ENV Dateien

### `apps/web/.env.local`
```
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
```

### `apps/api/.env`
```
SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY
```

## Supabase Setup
1. Neues Supabase Projekt erstellen.
2. SQL Editor oeffnen und ausfuehren in dieser Reihenfolge:
   - `supabase/schema.sql`
   - `supabase/policies.sql`
   - `supabase/seed.sql`
3. Auth Provider: Email/Password aktivieren.

## Deployment

### Single Vercel Project (Frontend + FastAPI)
1. Ein Vercel Projekt fuer das ganze Repo anlegen.
2. Root Directory auf `apps/web` setzen.
3. Build Command: `pnpm -C apps/web build`
4. Output: `.next`
5. Backend laeuft als Python Function unter `/api` via `apps/web/api/index.py`.
6. `NEXT_PUBLIC_API_URL` im Production-Env auf `https://<dein-projekt>.vercel.app/api` setzen.

### Alternativ (separat)
Du kannst `apps/api` auch separat auf Railway/Render deployen und das Frontend auf Vercel lassen.
Setze dann `NEXT_PUBLIC_API_URL` im Frontend auf die Backend URL.

## Stripe Placeholder
Im Backend ist ein Platzhalter fuer Stripe vorgesehen. Aktuell werden Bestellungen ohne Zahlung gespeichert.
=======
# E-commerce
Project for Module XXXXXX
>>>>>>> 79a5265f106ff545f0b9b984dccf1b36517a3146

