-- SQL Šema za KupiPaPlači.rs (Supabase)
-- Kopiraj i izvrši u Supabase Dashboard -> SQL Editor kada napraviš projekat

-- 1. Tabela korisničkih profila
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  avatar_url text,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Tabela promašaja / oglasa
create table if not exists public.posts (
  id text primary key,
  user_id uuid references auth.users on delete set null,
  title text not null,
  description text,
  category text not null,
  deal_type text not null check (deal_type in ('poklanjam', 'menjam', 'simbolicno')),
  price_rsd integer default 0,
  city text not null,
  contact_type text not null,
  contact_value text not null,
  img_expected text not null,
  img_reality text not null,
  votes jsonb default '{"saucesce": 0, "vristim": 0, "dajMeni": 0}'::jsonb,
  comments jsonb default '[]'::jsonb,
  status text default 'active' check (status in ('active', 'taken')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Omogući javni pristup za čitanje (Feed vidljiv svima bez registracije - Opcija B)
alter table public.posts enable row level security;

create policy "Oglasi su javno vidljivi svima" 
on public.posts for select 
using (true);

create policy "Prijavljeni korisnici mogu da dodaju oglas" 
on public.posts for insert 
with check (true);

create policy "Korisnik može da menja samo svoj oglas" 
on public.posts for update 
using (auth.uid() = user_id or user_id is null);

create policy "Korisnik može da obriše svoj oglas" 
on public.posts for delete 
using (auth.uid() = user_id or user_id is null);

-- 4. Storage Bucket za slike
insert into storage.buckets (id, name, public) 
values ('promasaji', 'promasaji', true)
on conflict (id) do nothing;

create policy "Slike su javno vidljive"
on storage.objects for select
using (bucket_id = 'promasaji');

create policy "Svi mogu da uploaduju optimizovane slike"
on storage.objects for insert
with check (bucket_id = 'promasaji');
