-- Vertex accounts: saved progress and answer history.
-- Run once in the Supabase dashboard: SQL Editor -> New query -> paste this file -> Run.
-- Safe to run again; it only creates what is missing and replaces the policies.

-- One row per user: the app's whole progress object and any answer keys they typed in.
create table if not exists public.progress (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  state      jsonb not null default '{}'::jsonb,
  keys       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- One row per answered problem, for the performance history on the profile page.
create table if not exists public.attempts (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  problem_id text not null check (char_length(problem_id) <= 16),
  choice     text check (choice in ('A','B','C','D','E')),
  correct    boolean,
  seconds    integer check (seconds >= 0 and seconds < 86400),
  created_at timestamptz not null default now()
);
create index if not exists attempts_user_time on public.attempts (user_id, created_at desc);

-- Row level security: every signed-in user can see and change only their own rows.
-- Visitors who are not signed in can read and write nothing.
alter table public.progress enable row level security;
alter table public.attempts enable row level security;

drop policy if exists "own progress: read"   on public.progress;
drop policy if exists "own progress: insert" on public.progress;
drop policy if exists "own progress: update" on public.progress;
create policy "own progress: read"   on public.progress for select to authenticated using (user_id = auth.uid());
create policy "own progress: insert" on public.progress for insert to authenticated with check (user_id = auth.uid());
create policy "own progress: update" on public.progress for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "own attempts: read"   on public.attempts;
drop policy if exists "own attempts: insert" on public.attempts;
drop policy if exists "own attempts: delete" on public.attempts;
create policy "own attempts: read"   on public.attempts for select to authenticated using (user_id = auth.uid());
create policy "own attempts: insert" on public.attempts for insert to authenticated with check (user_id = auth.uid());
create policy "own attempts: delete" on public.attempts for delete to authenticated using (user_id = auth.uid());

grant select, insert, update on public.progress to authenticated;
grant select, insert, delete on public.attempts to authenticated;
revoke all on public.progress, public.attempts from anon;

-- ---------------------------------------------------------------------------
-- Answer keys entered by the site's editors, one row per test (e.g. '2004B').
-- Everyone can read them (the app grades with them); only editors can write.
-- ---------------------------------------------------------------------------

-- Accounts allowed to enter answer keys. Add yourself after creating your account:
--   insert into public.key_editors (user_id) select id from auth.users where email = 'you@example.com';
create table if not exists public.key_editors (
  user_id  uuid primary key references auth.users (id) on delete cascade,
  added_at timestamptz not null default now()
);
alter table public.key_editors enable row level security;
drop policy if exists "editors: see own row" on public.key_editors;
create policy "editors: see own row" on public.key_editors for select to authenticated using (user_id = auth.uid());
grant select on public.key_editors to authenticated;
revoke all on public.key_editors from anon;

create or replace function public.is_key_editor() returns boolean
  language sql stable security definer set search_path = ''
  as $$ select exists (select 1 from public.key_editors where user_id = auth.uid()) $$;

create table if not exists public.answer_keys (
  contest    text primary key check (contest ~ '^(200[2-9]|201[0-9]|2020)[AB]$'),
  answers    text not null check (answers ~ '^[A-E]{25}$'),
  updated_by uuid references auth.users (id) on delete set null,
  updated_at timestamptz not null default now()
);
alter table public.answer_keys enable row level security;
drop policy if exists "keys: anyone can read"  on public.answer_keys;
drop policy if exists "keys: editors insert"   on public.answer_keys;
drop policy if exists "keys: editors update"   on public.answer_keys;
create policy "keys: anyone can read" on public.answer_keys for select to anon, authenticated using (true);
create policy "keys: editors insert"  on public.answer_keys for insert to authenticated with check (public.is_key_editor());
create policy "keys: editors update"  on public.answer_keys for update to authenticated using (public.is_key_editor()) with check (public.is_key_editor());
grant select on public.answer_keys to anon, authenticated;
grant insert, update on public.answer_keys to authenticated;

-- Every save is recorded, so a mistaken key can be traced and restored.
create table if not exists public.answer_key_history (
  id         bigint generated always as identity primary key,
  contest    text not null,
  answers    text not null,
  changed_by uuid,
  changed_at timestamptz not null default now()
);
alter table public.answer_key_history enable row level security;
drop policy if exists "key history: editors read" on public.answer_key_history;
create policy "key history: editors read" on public.answer_key_history for select to authenticated using (public.is_key_editor());
grant select on public.answer_key_history to authenticated;
revoke all on public.answer_key_history from anon;

create or replace function public.answer_keys_stamp() returns trigger
  language plpgsql security definer set search_path = ''
  as $$
  begin
    new.updated_by := auth.uid();
    new.updated_at := now();
    insert into public.answer_key_history (contest, answers, changed_by) values (new.contest, new.answers, auth.uid());
    return new;
  end $$;
drop trigger if exists answer_keys_stamp on public.answer_keys;
create trigger answer_keys_stamp before insert or update on public.answer_keys
  for each row execute function public.answer_keys_stamp();

-- ---------------------------------------------------------------------------
-- Saved "Teach me how to solve this problem" lessons, written once by the AI and reused.
-- Only the server (with SUPABASE_SECRET_KEY) reads and writes this table; browsers never touch it directly,
-- so nobody can plant a lesson. A lesson is regenerated if the problem's answer key changes.
-- ---------------------------------------------------------------------------
create table if not exists public.lessons (
  problem_id text primary key check (problem_id ~ '^20[0-2][0-9][AB][0-9]{1,2}$'),
  lesson     jsonb not null,
  answer     text check (answer in ('A','B','C','D','E')),
  version    integer not null default 2,
  model      text,
  created_at timestamptz not null default now()
);
alter table public.lessons enable row level security;
revoke all on public.lessons from anon, authenticated;

-- MathCounts trainer: its own progress, kept apart from the AMC progress above.
-- One row per user; state holds answered problems, stats and position (see public/mathcounts.js).
create table if not exists public.mc_progress (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  state      jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.mc_progress enable row level security;
drop policy if exists "own mc progress: read"   on public.mc_progress;
drop policy if exists "own mc progress: insert" on public.mc_progress;
drop policy if exists "own mc progress: update" on public.mc_progress;
create policy "own mc progress: read"   on public.mc_progress for select to authenticated using (user_id = auth.uid());
create policy "own mc progress: insert" on public.mc_progress for insert to authenticated with check (user_id = auth.uid());
create policy "own mc progress: update" on public.mc_progress for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
grant select, insert, update on public.mc_progress to authenticated;
revoke all on public.mc_progress from anon;

-- MathCounts lessons and full solutions, verified by the server before use (mc-lessons.js) and shared by every student.
-- Written and read only by the server with SUPABASE_SECRET_KEY; no access for site visitors.
create table if not exists public.mc_lessons (
  problem_id text primary key check (problem_id ~ '^20[0-9]{2}[NSP][ST][0-9]{2}$'),
  lesson     jsonb not null,
  answer     text,
  version    integer not null default 1,
  model      text,
  created_at timestamptz not null default now()
);
alter table public.mc_lessons enable row level security;
revoke all on public.mc_lessons from anon, authenticated;

-- Usage analytics (public/analytics.js). One row per session on one device: when it started, when the user was last
-- active in it, the seconds they were actually active (page visible and used in the last 2 minutes), split by AMC and
-- MathCounts, and the problems answered and answered correctly. A session ends after 30 minutes away, when the
-- day changes (so daily totals stay exact), or when the user signs out. Each user can read and write only their own rows;
-- every device writes its own sessions, so totals combine all devices.
create table if not exists public.usage_sessions (
  id                 uuid primary key,
  user_id            uuid not null default auth.uid() references auth.users (id) on delete cascade,
  started_at         timestamptz not null,
  last_seen_at       timestamptz not null,
  day                date not null,                 -- the user's local date when the session started
  active_seconds     integer not null default 0 check (active_seconds between 0 and 86400),
  amc_seconds        integer not null default 0 check (amc_seconds between 0 and 86400),
  mc_seconds         integer not null default 0 check (mc_seconds between 0 and 86400),
  problems_attempted integer not null default 0 check (problems_attempted between 0 and 5000),
  problems_completed integer not null default 0 check (problems_completed between 0 and 5000),
  device             text check (char_length(device) <= 60),
  updated_at         timestamptz not null default now(),
  check (last_seen_at >= started_at),
  check (problems_completed <= problems_attempted)
);
create index if not exists usage_sessions_user_time on public.usage_sessions (user_id, started_at desc);
create index if not exists usage_sessions_user_day on public.usage_sessions (user_id, day);
alter table public.usage_sessions enable row level security;
drop policy if exists "own usage: read"   on public.usage_sessions;
drop policy if exists "own usage: insert" on public.usage_sessions;
drop policy if exists "own usage: update" on public.usage_sessions;
drop policy if exists "own usage: delete" on public.usage_sessions;
create policy "own usage: read"   on public.usage_sessions for select to authenticated using (user_id = auth.uid());
create policy "own usage: insert" on public.usage_sessions for insert to authenticated with check (user_id = auth.uid());
create policy "own usage: update" on public.usage_sessions for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own usage: delete" on public.usage_sessions for delete to authenticated using (user_id = auth.uid());
grant select, insert, update, delete on public.usage_sessions to authenticated;
revoke all on public.usage_sessions from anon;

-- Daily totals for the signed-in user (all devices), for the Activity dashboard. Runs with the caller's rights, so row
-- level security still limits it to their own sessions.
create or replace function public.usage_by_day(since date default null)
returns table (day date, active_seconds bigint, amc_seconds bigint, mc_seconds bigint, problems_attempted bigint,
               problems_completed bigint, sessions bigint, last_seen_at timestamptz)
language sql stable security invoker set search_path = ''
as $$
  select s.day, sum(s.active_seconds), sum(s.amc_seconds), sum(s.mc_seconds), sum(s.problems_attempted),
         sum(s.problems_completed), count(*), max(s.last_seen_at)
  from public.usage_sessions s
  where s.user_id = auth.uid() and (since is null or s.day >= since)
  group by s.day order by s.day
$$;
revoke execute on function public.usage_by_day(date) from public, anon;
grant execute on function public.usage_by_day(date) to authenticated;
