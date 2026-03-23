-- ============================================================
-- MISSION: HIRED — Supabase Schema
-- Run this once in Supabase SQL Editor
-- ============================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ────────────────────────────────────────
-- CORE TABLES
-- ────────────────────────────────────────

-- User settings (start date, preferences)
create table if not exists user_settings (
  user_id      uuid references auth.users(id) on delete cascade primary key,
  start_date   date not null default current_date,
  email_digest boolean default true,
  created_at   timestamptz default now()
);

-- Task completions (w1-sf-0, w2-mc-3, etc.)
create table if not exists task_completions (
  id           uuid default uuid_generate_v4() primary key,
  user_id      uuid references auth.users(id) on delete cascade not null,
  task_key     text not null,
  completed_at timestamptz default now(),
  unique(user_id, task_key)
);

-- Daily habit logs
create table if not exists habit_logs (
  id           uuid default uuid_generate_v4() primary key,
  user_id      uuid references auth.users(id) on delete cascade not null,
  habit_id     text not null,   -- 'reading' | 'record' | 'case' | 'linkedin'
  log_date     date not null,
  completed_at timestamptz default now(),
  unique(user_id, habit_id, log_date)
);

-- Quiz scores per topic
create table if not exists quiz_scores (
  id           uuid default uuid_generate_v4() primary key,
  user_id      uuid references auth.users(id) on delete cascade not null,
  topic_id     text not null,
  score        integer not null,
  total        integer not null,
  pct          integer not null,
  completed_at timestamptz default now(),
  unique(user_id, topic_id)
);

-- Daily speaking drill logs
create table if not exists drill_logs (
  id           uuid default uuid_generate_v4() primary key,
  user_id      uuid references auth.users(id) on delete cascade not null,
  log_date     date not null,
  topic        text,
  completed_at timestamptz default now(),
  unique(user_id, log_date)
);

-- Target company application status
create table if not exists company_status (
  id           uuid default uuid_generate_v4() primary key,
  user_id      uuid references auth.users(id) on delete cascade not null,
  company_id   text not null,
  status_index integer default 0,
  updated_at   timestamptz default now(),
  unique(user_id, company_id)
);

-- SCAR stories
create table if not exists scar_stories (
  id           uuid default uuid_generate_v4() primary key,
  user_id      uuid references auth.users(id) on delete cascade not null,
  story_order  integer not null default 0,
  title        text not null default 'New Story',
  situation    text default '',
  challenge    text default '',
  action       text default '',
  result       text default '',
  updated_at   timestamptz default now()
);

-- Notes (debrief, insights, wins)
create table if not exists notes (
  id           uuid default uuid_generate_v4() primary key,
  user_id      uuid references auth.users(id) on delete cascade not null,
  note_type    text not null,   -- 'debrief' | 'insights' | 'wins'
  content      text default '',
  updated_at   timestamptz default now(),
  unique(user_id, note_type)
);

-- ────────────────────────────────────────
-- TIME TRACKING TABLES
-- ────────────────────────────────────────

-- Individual page sessions
create table if not exists time_sessions (
  id               uuid default uuid_generate_v4() primary key,
  user_id          uuid references auth.users(id) on delete cascade not null,
  page             text not null,
  started_at       timestamptz not null,
  duration_seconds integer not null,
  created_at       timestamptz default now()
);

-- Aggregated daily summary (updated on each session write)
create table if not exists daily_summary (
  id              uuid default uuid_generate_v4() primary key,
  user_id         uuid references auth.users(id) on delete cascade not null,
  summary_date    date not null,
  total_seconds   integer default 0,
  page_breakdown  jsonb default '{}',
  updated_at      timestamptz default now(),
  unique(user_id, summary_date)
);

-- ────────────────────────────────────────
-- BACKLOG TABLE
-- ────────────────────────────────────────

-- Tracks dismissed backlog items (so they don't keep re-appearing)
-- Completing an item creates the real record (habit_log, task_completion, etc.)
-- Dismissing stores a record here so it's suppressed
create table if not exists backlog_dismissals (
  id           uuid default uuid_generate_v4() primary key,
  user_id      uuid references auth.users(id) on delete cascade not null,
  item_key     text not null,    -- e.g. 'habit-reading-2024-01-15' or 'drill-2024-01-15'
  dismissed_at timestamptz default now(),
  unique(user_id, item_key)
);

-- ────────────────────────────────────────
-- ROW LEVEL SECURITY
-- ────────────────────────────────────────

alter table user_settings      enable row level security;
alter table task_completions   enable row level security;
alter table habit_logs         enable row level security;
alter table quiz_scores        enable row level security;
alter table drill_logs         enable row level security;
alter table company_status     enable row level security;
alter table scar_stories       enable row level security;
alter table notes              enable row level security;
alter table time_sessions      enable row level security;
alter table daily_summary      enable row level security;
alter table backlog_dismissals enable row level security;

-- Users can only read/write their own rows
create policy "own data" on user_settings      for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own data" on task_completions   for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own data" on habit_logs         for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own data" on quiz_scores        for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own data" on drill_logs         for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own data" on company_status     for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own data" on scar_stories       for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own data" on notes              for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own data" on time_sessions      for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own data" on daily_summary      for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own data" on backlog_dismissals for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ────────────────────────────────────────
-- FUNCTION: upsert daily summary
-- Called from the time-session API route
-- ────────────────────────────────────────
create or replace function upsert_daily_summary(
  p_user_id       uuid,
  p_date          date,
  p_seconds       integer,
  p_page          text
) returns void as $$
begin
  insert into daily_summary (user_id, summary_date, total_seconds, page_breakdown)
  values (
    p_user_id,
    p_date,
    p_seconds,
    jsonb_build_object(p_page, p_seconds)
  )
  on conflict (user_id, summary_date) do update set
    total_seconds  = daily_summary.total_seconds + p_seconds,
    page_breakdown = jsonb_set(
      daily_summary.page_breakdown,
      array[p_page],
      to_jsonb(coalesce((daily_summary.page_breakdown->>p_page)::integer, 0) + p_seconds)
    ),
    updated_at = now();
end;
$$ language plpgsql security definer;

-- ────────────────────────────────────────
-- SEED: default SCAR stories for new users
-- (triggered on first login via app code)
-- ────────────────────────────────────────
