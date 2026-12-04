# Architecture

Project Bali is a modular Next.js App Router application. The UI is organised around workspace-scoped domains; the database enforces the same boundary with PostgreSQL Row-Level Security.

## Decisions

- **Next.js + TypeScript:** one deployable web application, server rendering where appropriate, and strongly typed modules.
- **Supabase:** PostgreSQL, Auth and private Storage with workspace membership as the authorization source of truth.
- **Fixed-precision money:** `numeric(14,2)` for amounts and `numeric(18,8)` for exchange rates. Payments preserve their historical rate.
- **No double counting:** a quotation may create one linked expense commitment; payments belong to expenses and paid totals are derived only from payments.
- **Timezone separation:** wedding events default to `Asia/Makassar`; users default to `Asia/Singapore`.
- **Progressive delivery:** Phase 1 runs in browser-persistent demo mode until a dedicated Supabase project is connected; the SQL migration defines the production data layer.

## Security model

Every domain row carries a `workspace_id`. RLS permits reads to members and writes to owners/partners. Roles live in `workspace_members`, never user-editable JWT metadata. Publishable keys may be exposed to the browser; service-role keys must never be used by frontend code.
