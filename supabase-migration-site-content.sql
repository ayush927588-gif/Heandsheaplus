-- Run once in Supabase SQL Editor to enable the visual website editor.
create table if not exists public.site_content (
  page text not null,
  selector text not null,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id),
  primary key (page, selector)
);

alter table public.site_content enable row level security;

-- Visitors (including signed-out visitors) must be able to read published edits.
grant usage on schema public to anon, authenticated;
grant select on public.site_content to anon, authenticated;
grant insert, update, delete on public.site_content to authenticated;

drop policy if exists "Public can read site content" on public.site_content;
create policy "Public can read site content"
  on public.site_content for select to anon, authenticated using (true);

drop policy if exists "Salon admins can insert site content" on public.site_content;
create policy "Salon admins can insert site content"
  on public.site_content for insert to authenticated
  with check (public.is_salon_admin());

drop policy if exists "Salon admins can update site content" on public.site_content;
create policy "Salon admins can update site content"
  on public.site_content for update to authenticated
  using (public.is_salon_admin()) with check (public.is_salon_admin());

drop policy if exists "Salon admins can delete site content" on public.site_content;
create policy "Salon admins can delete site content"
  on public.site_content for delete to authenticated
  using (public.is_salon_admin());
