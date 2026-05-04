-- ================================================================
-- Almanac — Postgres schema
-- For Neon/Supabase. Run with `psql $DATABASE_URL -f schema.sql`.
-- Also: install Drizzle and use `drizzle-kit generate` for migrations.
-- ================================================================

-- ---------- USERS ----------
-- Clerk owns auth. We mirror the Clerk userId as our PK so we don't sync more than we need.
create table if not exists users (
  id              text primary key,                       -- Clerk user id ("user_xxx")
  email           text not null unique,
  display_name    text,
  created_at      timestamptz not null default now()
);

-- ---------- LAWNS ----------
-- One per user for v1. Future: allow multiple (front yard, back yard, etc).
create table if not exists lawns (
  id              uuid primary key default gen_random_uuid(),
  user_id         text not null references users(id) on delete cascade,
  zip             text not null,
  city            text,
  lat             numeric(8,5),
  lng             numeric(8,5),
  size_sqft       integer,                                 -- lawn area
  grass_type      text not null default 'bermuda',         -- 'bermuda' | 'fescue' | 'zoysia' | 'st_augustine'
  hoc_inches      numeric(3,2),                            -- height of cut, e.g. 1.50
  mower_type      text,                                    -- 'rotary' | 'reel'
  first_frost     date,
  last_frost      date,
  created_at      timestamptz not null default now(),
  unique (user_id)                                         -- v1: one lawn per user
);
create index if not exists lawns_user_idx on lawns(user_id);

-- ---------- TASK TEMPLATES ----------
-- The Bermuda schedule. Seeded from data/schedule.seed.ts.
-- Future grass types add rows with their own `grass_type` value.
create table if not exists task_templates (
  id              text primary key,                        -- e.g. 'bermuda-mar-1'
  grass_type      text not null,
  month           smallint not null check (month between 1 and 12),
  title           text not null,
  category        text not null,                           -- 'mow' | 'feed' | 'weed' | 'water' | 'observe' | 'plan' | 'rest'
  urgency         text not null,                           -- 'low' | 'med' | 'high'
  icon            text,                                    -- icon key from theme.jsx
  blurb           text not null,
  why             text,
  duration        text,                                    -- "2 hr", "30 min", "set timer"
  product_key     text,                                    -- references products(key)
  -- Soil-temp gating for adaptive scheduling
  soil_temp_min   smallint,
  soil_temp_max   smallint,
  green_up_pct    numeric(3,2)                             -- 0.00–1.00, surface only when this % green
);
create index if not exists task_templates_grass_month_idx on task_templates(grass_type, month);

-- ---------- USER TASKS ----------
-- An instance of a template, surfaced for a specific user-month.
-- Created on demand when a user views their dashboard for a given month.
create table if not exists user_tasks (
  id              uuid primary key default gen_random_uuid(),
  user_id         text not null references users(id) on delete cascade,
  template_id     text not null references task_templates(id),
  month           smallint not null,
  year            smallint not null,
  status          text not null default 'pending',        -- 'pending' | 'done' | 'skipped'
  completed_at    timestamptz,
  note            text,
  photo_url       text,
  created_at      timestamptz not null default now(),
  unique (user_id, template_id, month, year)
);
create index if not exists user_tasks_user_month_idx on user_tasks(user_id, year, month);
create index if not exists user_tasks_status_idx on user_tasks(user_id, status);

-- ---------- JOURNAL ----------
-- Free-form entries — observations, "the lawn looked great today".
create table if not exists journal_entries (
  id              uuid primary key default gen_random_uuid(),
  user_id         text not null references users(id) on delete cascade,
  body            text not null,
  photo_url       text,
  created_at      timestamptz not null default now()
);
create index if not exists journal_user_idx on journal_entries(user_id, created_at desc);

-- ---------- PRODUCTS ----------
-- Recommended products, referenced by task_templates.product_key.
create table if not exists products (
  key             text primary key,                        -- 'prodiamine', 'urea', 'celsius', 'triple-10'
  name            text not null,
  category        text not null,                           -- mirrors task category
  blurb           text,
  amazon_url      text,
  domyown_url     text
);

-- ---------- WEATHER CACHE ----------
-- Daily snapshot, keyed by zip. Cuts Open-Meteo calls dramatically.
create table if not exists weather_snapshots (
  zip             text not null,
  captured_at     timestamptz not null default now(),
  soil_temp_f     numeric(4,1),
  air_temp_f      numeric(4,1),
  precip_in       numeric(4,2),
  raw             jsonb,
  primary key (zip, captured_at)
);
create index if not exists weather_zip_recent_idx on weather_snapshots(zip, captured_at desc);

-- ---------- NOTIFICATION PREFS ----------
create table if not exists notification_prefs (
  user_id         text primary key references users(id) on delete cascade,
  email_weekly    boolean not null default true,
  email_alerts    boolean not null default true,
  digest_day      smallint not null default 0,             -- 0=Sun, 1=Mon...
  updated_at      timestamptz not null default now()
);
