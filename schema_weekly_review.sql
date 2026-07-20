-- ============================================================
-- MISSION: HIRED — Weekly Review addition
-- Run once in Supabase SQL Editor (after schema.sql)
--
-- Closes the program's loop: the plan tracked effort (tasks,
-- habits, quizzes, drills) but never outcomes. weekly_outcomes
-- stores what actually happened each week; /review renders the
-- retro and adapts the next week's emphasis from it.
-- ============================================================

create table if not exists weekly_outcomes (
  id           uuid default uuid_generate_v4() primary key,
  user_id      uuid references auth.users(id) on delete cascade not null,
  week_number  integer not null,
  applications integer not null default 0,
  replies      integer not null default 0,
  interviews   integer not null default 0,
  offers       integer not null default 0,
  reflection   text default '',
  updated_at   timestamptz default now(),
  unique(user_id, week_number)
);

alter table weekly_outcomes enable row level security;

create policy "own data" on weekly_outcomes for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
