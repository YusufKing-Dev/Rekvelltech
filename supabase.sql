-- Run in Supabase: SQL Editor. Then create your admin user under Authentication > Users and disable public sign-ups.
create table if not exists site_content (id int primary key, data jsonb not null);
create table if not exists enquiries (id uuid primary key default gen_random_uuid(), created_at timestamptz default now(),
  name text, email text, phone text, biz text, service text, msg text);
alter table site_content enable row level security;
alter table enquiries enable row level security;
create policy "public read content" on site_content for select using (true);
create policy "admin write content" on site_content for all to authenticated using (true) with check (true);
create policy "anyone can enquire" on enquiries for insert to anon, authenticated with check (true);
create policy "admin read enquiries" on enquiries for select to authenticated using (true);
create policy "admin delete enquiries" on enquiries for delete to authenticated using (true);
