# Project Bali

A private, full-stack destination wedding planning platform for a Bali wedding. The current Phase 1 build includes a responsive premium dashboard, live financial calculations, venue and vendor comparison, payments, guests, tasks, settings, and a secure Supabase schema.

## Current operating mode

The application is connected to its own Singapore-region Supabase project. Authentication, workspace settings, expenses, guests and tasks persist in PostgreSQL behind Row-Level Security. The sample venue and vendor cards remain fictional planning concepts, not factual recommendations.

## Run locally

Requirements: Node.js 22 or later and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`, create an account, and confirm the verification email from Supabase. Your first successful sign-in creates a private owner workspace automatically.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

The build uses webpack because the current execution sandbox prevents Turbopack from binding its internal worker port.

## Supabase setup

The dedicated `project-bali` project is provisioned and the committed migrations have been applied. `.env.example` contains the browser-safe project URL and publishable key. Copy it to `.env.local` for local development, and add the same two variables to the Vercel project settings for deployment.

Only the publishable key belongs in the browser. Never add a service-role key or database password to a `NEXT_PUBLIC_` variable.

## Documentation

- `ARCHITECTURE.md` — system boundaries, security and major decisions
- `ROADMAP.md` — completed work and unfinished phases
- `supabase/migrations/` — database schema and RLS policies

## Deployment

The app is Vercel-ready. Configure the two public Supabase variables in the deployment environment, run all checks, then connect the repository. Public deployment and paid service provisioning require explicit approval.
