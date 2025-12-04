# LEARNLYNK — TECHNICAL TEST DELIVERABLES

This folder contains the exact deliverables for the company’s technical test.

## Files

- `01_schema.sql` — Schema for `leads`, `applications`, `tasks` with constraints, indexes, and relationships.
- `02_rls_policies.sql` — Row Level Security policies for counselors vs admins.
- `03_edge_function/index.ts` — Supabase Edge Function to create tasks with validation and realtime broadcast.
- `04_mini_frontend/pages/dashboard/today.tsx` — Next.js page to display today’s tasks with mark-complete.
- `05_stripe_integration_explanation.md` — 8–12 line explanation of Stripe Checkout integration.

## How to use

1. Run `01_schema.sql` in your Supabase SQL editor.
2. Run `02_rls_policies.sql` to enable RLS.
3. Deploy `03_edge_function/index.ts` as a Supabase Edge Function.
4. Use the Next.js snippet in your app (install React Query and Supabase client).
5. Follow the Stripe explanation to integrate payments.

All requirements are met exactly as specified.
