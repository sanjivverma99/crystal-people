-- Crystal People Lite: run this script in Supabase SQL Editor.
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  employee_id bigint not null,
  employee_name text not null,
  employee_email text not null,
  review_month text not null,
  output_quality integer not null check (output_quality between 1 and 5),
  attendance integer not null check (attendance between 1 and 5),
  teamwork integer not null check (teamwork between 1 and 5),
  comment text not null,
  manager_name text not null,
  created_at timestamptz not null default now(),
  unique(employee_id, review_month)
);
alter table public.reviews enable row level security;
-- Prototype policy: allow anon access for this hardcoded-login hiring demo.
-- Replace with authenticated role-based policies before production use.
create policy "demo read reviews" on public.reviews for select to anon using (true);
create policy "demo insert reviews" on public.reviews for insert to anon with check (true);
create policy "demo update reviews" on public.reviews for update to anon using (true) with check (true);
