-- ZeRank Supabase schema (prototype)
-- Run in Supabase SQL Editor, project ZeRank (xgoooujzgpqkyphsrjbr)
-- Profiles mirror the localStorage user object; friends/chats mirror the old friend rows.
--
-- !!! WARNING — DO NOT RE-ADD "public all" POLICIES !!!
-- An earlier version of this file created permissive "public all" policies
-- (anyone, including the anon key, could read/write everything). Those
-- policies were replaced on 30 Nov 2026 by the tightened set below, and
-- on 3 Dec 2026 the profiles SELECT was narrowed further (self + friends
-- only). Re-running the old version would REOPEN the database. This file
-- is now the single self-contained setup: it drops "public all" if it
-- still exists and creates only the tightened policies. It is safe to
-- re-run: tables, columns, policies, indexes and functions are all
-- guarded with IF NOT EXISTS / DROP IF EXISTS / CREATE OR REPLACE.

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
  bio text,
  last_profile_edit bigint,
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
  client_id text,
  created_at timestamptz default now()
);

create index if not exists chats_pair_idx on public.chats (sender_id, receiver_id, created_at);
create index if not exists friends_user_idx on public.friends (user_id);
-- Chat idempotency key (bug fix 3 Dec 2026): the second insert of the
-- same pending message conflicts here instead of duplicating it.
-- Partial index: legacy rows with client_id NULL are left alone.
create unique index if not exists chats_client_id_unique
  on public.chats (client_id) where client_id is not null;

-- Columns added by later migrations, kept here so a fresh setup has them.
-- (Harmless on an existing database.)
alter table public.profiles add column if not exists bio text;
alter table public.profiles add column if not exists last_profile_edit bigint;
alter table public.chats add column if not exists client_id text;

-- RLS: tightened policies (30 Nov 2026) + profile visibility (3 Dec 2026).
-- * anon (no login) gets NO policy on any table, so the anon key alone
--   cannot read, write, or delete anything.
-- * profiles SELECT: only your own row and rows of ACCEPTED friends
--   (narrowed 17 Dec 2026, medium bug o1: any-status access meant a mere
--   pending request exposed the full profile, email included).
--   INSERT/UPDATE/DELETE are locked to the owner (id = auth.uid()).
-- * friends rows may be read/written only by the two parties. The app
--   mirrors each friendship in both directions, so the policy allows
--   either party — but a BEFORE INSERT/UPDATE trigger
--   (guard_friend_transition, 17 Dec 2026) only allows legal status
--   transitions, so a friendship cannot be forced to 'accepted' without
--   the recipient accepting first.
-- * chats rows may be read/deleted only by sender or receiver (deleting
--   a friend deletes the history both ways); inserts only with
--   sender_id = auth.uid() AND an accepted friendship; updates only by
--   the receiver and only the read flag (guard_chat_update trigger,
--   minor bug o2, 17 Dec 2026).
alter table public.profiles enable row level security;
alter table public.friends enable row level security;
alter table public.chats enable row level security;

-- Remove the old permissive policies if they still exist.
drop policy if exists "public all" on public.profiles;
drop policy if exists "public all" on public.friends;
drop policy if exists "public all" on public.chats;
drop policy if exists "profiles_select_authenticated" on public.profiles;

create policy "profiles_select_self_or_friend" on public.profiles
  for select to authenticated using (
    id = auth.uid()
    or exists (select 1 from public.friends f
               where f.status = 'accepted'
                 and ((f.user_id = auth.uid() and f.friend_id = profiles.id)
                   or (f.friend_id = auth.uid() and f.user_id = profiles.id)))
  );
create policy "profiles_insert_own" on public.profiles
  for insert to authenticated with check (id = auth.uid());
create policy "profiles_update_own" on public.profiles
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy "profiles_delete_own" on public.profiles
  for delete to authenticated using (id = auth.uid());

create policy "friends_parties" on public.friends
  for all to authenticated
  using (user_id = auth.uid() or friend_id = auth.uid())
  with check (user_id = auth.uid() or friend_id = auth.uid());

-- Friend status transition guard (medium bug o1, 17 Dec 2026): the
-- parties policy above alone let any logged-in user insert 'accepted'
-- rows in both directions — a forced friendship. This trigger only
-- allows legal transitions. INSERT: own row 'pending_out' (upgraded to
-- 'accepted' if the mirror already is), 'pending_in' only if the mirror
-- is 'pending_out', 'accepted' only if the mirror is already accepted;
-- mirror row creation mirrors those rules. UPDATE: recipient accepts
-- own 'pending_in' row; 'pending_out' -> 'accepted' only once the
-- mirror is accepted; any other transition silently keeps the old
-- status so stale sync loops do not abort. Admin contexts (no
-- auth.uid()) pass through for manual repair.
create or replace function public.guard_friend_transition()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  me uuid := auth.uid();
  mirror_status text;
begin
  if me is null then
    return new;
  end if;
  if new.user_id = new.friend_id then
    raise exception 'cannot friend yourself';
  end if;

  if tg_op = 'INSERT' then
    if new.user_id = me then
      select f.status into mirror_status from public.friends f
       where f.user_id = new.friend_id and f.friend_id = new.user_id;
      if new.status = 'pending_out' then
        if mirror_status = 'accepted' then
          new.status := 'accepted';
        end if;
        return new;
      elsif new.status = 'pending_in' and mirror_status = 'pending_out' then
        return new;
      elsif new.status = 'accepted' and mirror_status = 'accepted' then
        return new;
      end if;
      raise exception 'illegal friend row insert';
    elsif new.friend_id = me then
      select f.status into mirror_status from public.friends f
       where f.user_id = me and f.friend_id = new.user_id;
      if new.status = 'pending_in' and mirror_status = 'pending_out' then
        return new;
      elsif new.status = 'pending_out' and mirror_status = 'pending_in' then
        return new;
      elsif new.status = 'accepted' and mirror_status = 'accepted' then
        return new;
      end if;
      raise exception 'illegal friend mirror insert';
    else
      raise exception 'not a party to this friendship';
    end if;
  end if;

  -- UPDATE
  if new.user_id <> old.user_id or new.friend_id <> old.friend_id then
    raise exception 'friend row identity cannot change';
  end if;
  if new.status = old.status then
    return new;
  end if;
  if old.status = 'pending_in' and new.status = 'accepted'
     and old.user_id = me then
    return new;
  end if;
  if old.status = 'pending_out' and new.status = 'accepted' then
    select f.status into mirror_status from public.friends f
     where f.user_id = old.friend_id and f.friend_id = old.user_id;
    if mirror_status = 'accepted' then
      return new;
    end if;
  end if;
  new.status := old.status;
  return new;
end;
$$;

drop trigger if exists friends_guard_transition on public.friends;
create trigger friends_guard_transition
  before insert or update on public.friends
  for each row execute function public.guard_friend_transition();

create policy "chats_select_participants" on public.chats
  for select to authenticated using (sender_id = auth.uid() or receiver_id = auth.uid());
create policy "chats_insert_sender" on public.chats
  for insert to authenticated with check (
    sender_id = auth.uid()
    and exists (select 1 from public.friends f
                where f.status = 'accepted'
                  and ((f.user_id = sender_id and f.friend_id = receiver_id)
                    or (f.user_id = receiver_id and f.friend_id = sender_id)))
  );
create policy "chats_update_receiver" on public.chats
  for update to authenticated
  using (receiver_id = auth.uid())
  with check (receiver_id = auth.uid());

-- Chat immutability guard (minor bug o2, 17 Dec 2026): the only update
-- the app makes is the receiver marking messages read. Text, parties,
-- client_id and created_at can never change; the read flag only by the
-- receiver. Admin contexts (no auth.uid()) pass through.
create or replace function public.guard_chat_update()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    return new;
  end if;
  if new.sender_id <> old.sender_id
     or new.receiver_id <> old.receiver_id
     or new.text <> old.text
     or new.client_id is distinct from old.client_id
     or new.created_at <> old.created_at then
    raise exception 'chat message is immutable';
  end if;
  if new.read <> old.read and auth.uid() <> old.receiver_id then
    new.read := old.read;
  end if;
  return new;
end;
$$;

drop trigger if exists chats_guard_update on public.chats;
create trigger chats_guard_update
  before update on public.chats
  for each row execute function public.guard_chat_update();
create policy "chats_delete_participants" on public.chats
  for delete to authenticated using (sender_id = auth.uid() or receiver_id = auth.uid());

-- Email lookup for adding a friend: public columns only, no email.
-- (Email is already known to the person typing it, so it is not returned.)
create or replace function public.lookup_profile_by_email(p_email text)
returns table (id uuid, name text, class_id text, origin_class text,
               stats jsonb, streak int, avatar text)
language sql security definer stable as $$
  select p.id, p.name, p.class_id, p.origin_class, p.stats, p.streak, p.avatar
  from public.profiles p where lower(p.email) = lower(p_email) limit 1;
$$;
revoke all on function public.lookup_profile_by_email(text) from public;
grant execute on function public.lookup_profile_by_email(text) to authenticated;

-- Lookup by id for resolving friend rows (C6): the app must be able to
-- turn a friends-row friend_id into an email even when the profile is not
-- readable through SELECT. Guarded like the SELECT policy above
-- (accepted friends), plus the recipient of a pending request may
-- resolve the sender; email is returned because the caller needs it to
-- match the friends row to a local entry.
create or replace function public.lookup_profile_by_id(p_id uuid)
returns table (id uuid, email text, name text, class_id text, origin_class text,
               stats jsonb, streak int, avatar text, bio text)
language sql security definer stable as $$
  select p.id, p.email, p.name, p.class_id, p.origin_class, p.stats, p.streak, p.avatar, p.bio
  from public.profiles p
  where p.id = p_id
    and (p.id = auth.uid()
         or exists (select 1 from public.friends f
                    where f.status = 'accepted'
                      and ((f.user_id = auth.uid() and f.friend_id = p.id)
                        or (f.friend_id = auth.uid() and f.user_id = p.id)))
         or exists (select 1 from public.friends f
                    where f.user_id = p.id and f.friend_id = auth.uid()
                      and f.status = 'pending_out'))
  limit 1;
$$;
revoke all on function public.lookup_profile_by_id(uuid) from public;
grant execute on function public.lookup_profile_by_id(uuid) to authenticated;

-- Verify: list the resulting policies
select tablename, policyname, roles, cmd from pg_policies
where tablename in ('profiles', 'friends', 'chats') order by tablename, policyname;
