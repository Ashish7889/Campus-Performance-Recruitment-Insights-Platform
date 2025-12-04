# SECTION 4: Mini Frontend Exercise

## /dashboard/today

- Fetch tasks due today from Supabase.
- Display in a table: Task title, Related application ID, Due date, Status.
- “Mark Complete” button → update task status via Supabase.
- Refresh UI using React Query (TanStack Query).
- Show loading & error states.

## Setup

```bash
npx create-next-app@latest supabase-nextjs-dashboard --typescript --tailwind --eslint
cd supabase-nextjs-dashboard
npm install @supabase/supabase-js @tanstack/react-query
```

Set `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Run:

```bash
npm run dev
```

Visit `http://localhost:3000/dashboard/today`.
