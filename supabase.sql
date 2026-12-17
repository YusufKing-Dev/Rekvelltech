-- Run the WHOLE file in Supabase: SQL Editor. It is safe to run again at any time.
-- Then create your admin user under Authentication > Users and disable public sign-ups.

create table if not exists site_content (id int primary key, data jsonb not null);
create table if not exists enquiries (id uuid primary key default gen_random_uuid(), created_at timestamptz default now(),
  name text, email text, phone text, biz text, service text, msg text);

alter table site_content enable row level security;
alter table enquiries enable row level security;

-- Table permissions (needed on newer Supabase projects, otherwise "permission denied for table")
grant usage on schema public to anon, authenticated;
grant select on site_content to anon, authenticated;
grant insert, update, delete on site_content to authenticated;
grant insert on enquiries to anon, authenticated;
grant select, delete on enquiries to authenticated;

-- Row rules
drop policy if exists "public read content" on site_content;
drop policy if exists "admin write content" on site_content;
drop policy if exists "anyone can enquire" on enquiries;
drop policy if exists "admin read enquiries" on enquiries;
drop policy if exists "admin delete enquiries" on enquiries;
create policy "public read content" on site_content for select using (true);
create policy "admin write content" on site_content for all to authenticated using (true) with check (true);
-- Enquiries: anyone may send one, but with sensible size limits (stops oversized spam)
create policy "anyone can enquire" on enquiries for insert to anon, authenticated with check (
  char_length(coalesce(name, '')) between 2 and 120
  and char_length(coalesce(email, '')) between 5 and 200
  and char_length(coalesce(phone, '')) <= 40
  and char_length(coalesce(biz, '')) <= 200
  and char_length(coalesce(service, '')) <= 200
  and char_length(coalesce(msg, '')) between 10 and 3000);
create policy "admin read enquiries" on enquiries for select to authenticated using (true);
create policy "admin delete enquiries" on enquiries for delete to authenticated using (true);

-- Image storage for the admin (screenshots and team photos)
insert into storage.buckets (id, name, public) values ('site-media', 'site-media', true)
  on conflict (id) do update set public = true;
drop policy if exists "site media read" on storage.objects;
drop policy if exists "site media insert" on storage.objects;
drop policy if exists "site media update" on storage.objects;
drop policy if exists "site media delete" on storage.objects;
create policy "site media read" on storage.objects for select using (bucket_id = 'site-media');
create policy "site media insert" on storage.objects for insert to authenticated with check (bucket_id = 'site-media');
create policy "site media update" on storage.objects for update to authenticated using (bucket_id = 'site-media') with check (bucket_id = 'site-media');
create policy "site media delete" on storage.objects for delete to authenticated using (bucket_id = 'site-media');
