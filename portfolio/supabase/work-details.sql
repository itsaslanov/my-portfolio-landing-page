-- Project detail fields for the "Read more" modal.
-- Run this once in the Supabase SQL Editor BEFORE deploying the new code
-- (the admin form saves these columns and fails until they exist).
-- Safe to run more than once. Existing RLS policies cover the new columns.

-- Shared across languages -------------------------------------------------
alter table public.works
  add column if not exists year smallint,
  add column if not exists status text,
  add column if not exists stack jsonb not null default '[]'::jsonb,
  add column if not exists github_url text not null default '',
  add column if not exists repo_private boolean not null default false;

alter table public.works drop constraint if exists works_year_check;
alter table public.works add constraint works_year_check
  check (year is null or year between 1990 and 2100);

alter table public.works drop constraint if exists works_status_check;
alter table public.works add constraint works_status_check
  check (status is null or status in ('live', 'in_progress', 'archived'));

alter table public.works drop constraint if exists works_stack_check;
alter table public.works add constraint works_stack_check
  check (jsonb_typeof(stack) = 'array');

-- Per language (en / ko) -------------------------------------------------
alter table public.work_translations
  add column if not exists role text not null default '',
  add column if not exists sections jsonb not null default '[]'::jsonb;

alter table public.work_translations drop constraint if exists work_translations_sections_check;
alter table public.work_translations add constraint work_translations_sections_check
  check (jsonb_typeof(sections) = 'array');

-- Optional: group Myspeak's existing tags (from its current tech list).
-- Fill in role / year / status / sections in the admin afterwards.
update public.works
set stack = '[
  {"group": "Frontend",     "items": ["Next.js", "Tailwind CSS", "Framer Motion"]},
  {"group": "Backend",      "items": ["Node.js", "Express", "Supabase"]},
  {"group": "Integrations", "items": ["Buy Me a Coffee"]}
]'::jsonb
where id = '4351ac61-58ea-436d-9716-1515d005fb09'
  and stack = '[]'::jsonb;

-- Check:
select w.id, t.project_name, w.year, w.status, w.github_url, w.repo_private, w.stack, t.role, t.sections
from public.works w
join public.work_translations t on t.work_id = w.id and t.locale = 'en'
order by w.sort_order;
