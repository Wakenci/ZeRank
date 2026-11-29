-- ZeRank Supabase schema (prototype)
-- Run in Supabase SQL Editor, project ZeRank (xgoooujzgpqkyphsrjbr)
-- Profiles mirror the localStorage user object; friends/chats mirror the old friend rows.

create table if not exists public.profiles (
  id uuid primary key,
  email text unique not null,
  name text,
  lang text default 'en',
  class_id text,
  origin_class text,
  stats jsonb default '{"Strength":0,"Endurance":0,"Knowledge":0,"Focus":0,"Discipline":0,"Charisma":0}'::jsonb,
  streak integer default 0,
  last_active date,
  last_seen date,
  last_decay date,
  tutorial_done boolean default false,
  completed jsonb default '{}'::jsonb,
  avatar text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.friends (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  friend_id uuid not null references public.profiles(id) on delete cascade,
  status text default 'pending_out',
  friend_streak integer default 0,
  last_both_date date,
  created_at timestamptz default now(),
  unique(user_id, friend_id)
);

create table if not exists public.chats (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references public.profiles(id) on delete cascade,
  receiver_id uuid not null references public.profiles(id) on delete cascade,
  text text not null,
  read boolean default false,
  created_at timestamptz default now()
);

create index if not exists chats_pair_idx on public.chats (sender_id, receiver_id, created_at);
create index if not exists friends_user_idx on public.friends (user_id);

-- Prototype RLS: permissive for anon + authenticated (same trust model as the
-- old localStorage version). Tighten these policies before a public launch.
alter table public.profiles enable row level security;
alter table public.friends enable row level security;
alter table public.chats enable row level security;

do $$
begin
  if not exists (select 1 from pg_policies where tablename='profiles' and policyname='public all') then
    create policy "public all" on public.profiles for all to anon, authenticated using (true) with check (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='friends' and policyname='public all') then
    create policy "public all" on public.friends for all to anon, authenticated using (true) with check (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='chats' and policyname='public all') then
    create policy "public all" on public.chats for all to anon, authenticated using (true) with check (true);
  end if;
end $$;
