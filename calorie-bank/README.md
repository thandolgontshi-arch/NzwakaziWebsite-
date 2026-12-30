# Calorie Bank
Separate React + Supabase nutrition tracker with email login, daily calorie budget, meal deductions, donut chart, and 7-day progress.
## Setup
1. Create a Supabase project.
2. In SQL Editor, run `supabase/schema.sql`.
3. Enable Email authentication.
4. Copy Project URL and anon/public key.
5. Create `.env.local`:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```
6. Run `npm install`, then `npm run dev`.
