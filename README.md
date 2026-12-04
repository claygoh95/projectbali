# Project Bali

A private, full-stack destination wedding planning platform for a Bali wedding. The current Phase 1 build includes a responsive premium dashboard, live financial calculations, venue and vendor comparison, payments, guests, tasks, settings, and a secure Supabase schema.

## Current operating mode

The UI is functional in **demo mode** and persists additions and settings in browser storage. The sample venue and vendor records are fictional planning concepts, not factual recommendations. A dedicated remote Supabase project has not been provisioned, so no existing Supabase resource is touched.

## Run locally

Requirements: Node.js 22 or later and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. Supabase environment values are optional while using demo mode.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

The build uses webpack because the current execution sandbox prevents Turbopack from binding its internal worker port.

## Supabase setup

1. Create a dedicated Supabase project; do not reuse an unrelated database.
2. Apply `supabase/migrations/20261203180000_initial_phase_one.sql` through the Supabase migration workflow.
3. Run Supabase security and performance advisors and resolve findings.
4. Copy the project URL and publishable key into `.env.local`.
5. Create a private `wedding-documents` bucket and add workspace-path Storage policies before enabling uploads.

Only the publishable key belongs in the browser. Never add a service-role key or database password to a `NEXT_PUBLIC_` variable.

## Documentation

- `ARCHITECTURE.md` — system boundaries, security and major decisions
- `ROADMAP.md` — completed work and unfinished phases
- `supabase/migrations/` — database schema and RLS policies

## Deployment

The app is Vercel-ready. Configure the two public Supabase variables in the deployment environment, run all checks, then connect the repository. Public deployment and paid service provisioning require explicit approval.
