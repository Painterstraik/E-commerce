<<<<<<< HEAD
# Bubble PC Shop Monorepo

E-Commerce Setup für PC Komponenten und Reinigungsutensilien.

## Upadte Github
- für aktuellen stand `
```bash
git config --global alias.forcepull "!git fetch origin && git reset --hard origin/main && git clean -fd" im Terminal ausführen 
```
```bash
git forcepull aktuellen Stand pullen 
```
 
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
Frontend läuft auf `http://localhost:3000`.

### 3) Backend starten
```bash
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r apps/api/requirements.txt
uvicorn apps.api.main:app --reload --port 8000
```
Backend läuft auf `http://localhost:8000`.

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
2. SQL Editor oeffnen und ausführen in dieser Reihenfolge:
   - `supabase/schema.sql`
   - `supabase/policies.sql`
   - `supabase/seed.sql`
3. Auth Provider: Email/Password aktivieren.

## Deployment

### Single Vercel Project (Frontend + FastAPI)
1. Ein Vercel Projekt für das ganze Repo anlegen.
2. Root Directory auf `apps/web` setzen.
3. Build Command: `pnpm -C apps/web build`
4. Output: `.next`
5. Backend läuft als Python Function unter `/api` via `apps/web/api/index.py`.
6. `NEXT_PUBLIC_API_URL` im Production-Env auf `https://<dein-projekt>.vercel.app/api` setzen.

### Alternativ Seperate Lösung
`apps/api` separat auf Railway/Render deployen und das Frontend auf Vercel lassen.
dann `NEXT_PUBLIC_API_URL` im Frontend auf die Backend URL.

## Stripe Placeholder
Im Backend ist ein Platzhalter für Stripe vorgesehen. Aktuell werden Bestellungen ohne Zahlung gespeichert.
=======
# E-commerce
Project for Module XXXXXX
>>>>>>> 79a5265f106ff545f0b9b984dccf1b36517a3146

