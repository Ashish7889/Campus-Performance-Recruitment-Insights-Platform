# Supabase Examples (Company Requirements)

This folder contains **exact implementations** of the company’s technical evaluation tasks.  
These are **stand‑alone examples** and do not interfere with the main Campus Performance Platform.

## Sections

1. **Schema** (`supabase-schema.sql`) – Leads, Applications, Tasks with constraints, indexes, and checks.
2. **RLS Policies** (`supabase-policies.sql`) – Row‑level security for counselors vs admins.
3. **Edge Function** (`edge-function/`) – TypeScript function to create a task and broadcast.
4. **Mini Frontend** (`nextjs-dashboard/`) – Next.js page showing today’s tasks with mutations.
5. **Integration Notes** (`stripe-integration-notes.md`) – How to implement Stripe Checkout for an application fee.

Each folder/file is self‑contained and can be run directly in a Supabase project or a local Next.js dev environment.
