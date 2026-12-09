-- He & She A+ Salon — Phase 2: shared services and prices
create extension if not exists pgcrypto;

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  price numeric(10,2) not null default 0,
  description text,
  image_url text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.services add column if not exists id uuid default gen_random_uuid();
alter table public.services add column if not exists name text;
alter table public.services add column if not exists category text;
alter table public.services add column if not exists price numeric(10,2) default 0;
alter table public.services add column if not exists description text;
alter table public.services add column if not exists image_url text;
alter table public.services add column if not exists is_active boolean not null default true;
alter table public.services add column if not exists sort_order integer not null default 0;
alter table public.services add column if not exists created_at timestamptz not null default now();
alter table public.services add column if not exists updated_at timestamptz not null default now();

update public.services set id = gen_random_uuid() where id is null;
update public.services set is_active = true where is_active is null;
update public.services set sort_order = 0 where sort_order is null;

alter table public.services enable row level security;

drop policy if exists "services_public_read_active_phase2" on public.services;
create policy "services_public_read_active_phase2" on public.services
for select to anon, authenticated
using (is_active = true or public.is_salon_admin());

drop policy if exists "services_admin_manage_phase2" on public.services;
create policy "services_admin_manage_phase2" on public.services
for all to authenticated
using (public.is_salon_admin())
with check (public.is_salon_admin());
