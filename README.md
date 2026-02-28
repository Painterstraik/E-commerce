# Bubble PC Shop Monorepo

E-Commerce Setup fuer PC-Systeme, Komponenten und Reinigungsprodukte.

## Struktur
- `apps/web` Next.js Frontend
- `apps/api` FastAPI (optional, nicht noetig fuer Produktlisting im Frontend)
- `packages/shared` gemeinsame Types und Schemas
- `supabase` SQL Schema, Policies, Seed

## Setup
1. Abhaengigkeiten installieren:
```bash
pnpm install
```
2. Frontend starten:
```bash
pnpm dev:web
```

## Environment (`apps/web/.env.local`)
```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
NEXT_PUBLIC_SUPABASE_PRODUCTS_BUCKET=products
```

## Supabase Setup
1. Projekt in Supabase erstellen.
2. SQL in dieser Reihenfolge ausfuehren:
   - `supabase/schema.sql`
   - `supabase/policies.sql`
   - `supabase/seed.sql`

## Deployment (Vercel)
- Root: `apps/web`
- Build: `pnpm -C apps/web build`
- Output: `.next`
- In Vercel dieselben `NEXT_PUBLIC_SUPABASE_*` Variablen setzen.
