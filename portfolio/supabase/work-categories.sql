-- Adds Work section categories to an existing database.
-- Run this once if your Supabase database was created before work_category existed.

alter table public.works
add column if not exists work_category text not null default 'development';

alter table public.works
alter column work_category set default 'development';

alter table public.works
drop constraint if exists works_work_category_check;

update public.works
set work_category = case
  when id in (
    '68982c8b25620391c1289f8c',
    '68982d3525620391cb289f93',
    '68982d3525620391cb289f93_wave'
  ) then 'design'
  else 'development'
end;

alter table public.works
add constraint works_work_category_check
check (work_category in ('design', 'development'));
