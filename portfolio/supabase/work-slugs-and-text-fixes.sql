-- Project URL slugs (?project=<slug>) and text fixes.
-- Run once in the Supabase SQL Editor. Safe to run more than once.
-- The site works before this runs too: without a stored slug, the code makes
-- one from the English title. Storing it keeps links stable if a title changes.

-- 1. Slug column -------------------------------------------------------------
alter table public.works
  add column if not exists slug text;

create unique index if not exists works_slug_key on public.works (slug);

update public.works set slug = v.slug
from (values
  ('4351ac61-58ea-436d-9716-1515d005fb09',  'myspeak'),
  ('f5e3280a-b789-48ae-87ec-98c2a6eebdc5',  'ui-ux-redesign-for-oaziz-cc'),
  ('68982c8b25620391c1289f8c',              'ui-design-for-oaziz-cc'),
  ('68982cd325620391cb289f8e',              'glowing-perfume'),
  ('68982d3525620391cb289f93',              'jelsiye-web-design'),
  ('68982d3525620391cb289f93_wave',         'wave-glassmorphism-design')
) as v(id, slug)
where public.works.id = v.id
  and public.works.slug is null;

-- 2. Myspeak hosting: Railway -> Render ---------------------------------------
-- Row: work_translations (work_id = Myspeak, locale = 'en' and 'ko')
-- Column: sections (jsonb), item "How it works" / "작동 방식", field body.
update public.work_translations
set sections = replace(sections::text, 'server on Railway', 'server on Render')::jsonb
where work_id = '4351ac61-58ea-436d-9716-1515d005fb09'
  and locale = 'en';

update public.work_translations
set sections = replace(sections::text, 'Railway에 배포한', 'Render에 배포한')::jsonb
where work_id = '4351ac61-58ea-436d-9716-1515d005fb09'
  and locale = 'ko';

-- 2b. Myspeak: remove the Electron desktop-app sentence (not built yet) ------
-- Row: work_translations (Myspeak, 'en' and 'ko'), column: sections,
-- item "Challenges" / "도전 과제", last sentence of body.
update public.work_translations
set sections = replace(sections::text, ' I also packaged it as a Windows desktop app with Electron.', '')::jsonb
where work_id = '4351ac61-58ea-436d-9716-1515d005fb09'
  and locale = 'en';

update public.work_translations
set sections = replace(sections::text, ' 또한 Electron을 이용해 Windows 데스크톱 앱으로도 패키징했습니다.', '')::jsonb
where work_id = '4351ac61-58ea-436d-9716-1515d005fb09'
  and locale = 'ko';

-- 3. Capitalization -------------------------------------------------------------
-- Myspeak short description. Row: work_translations (Myspeak, 'en'), column: description.
update public.work_translations
set description = replace(description, 'NEXT.JS', 'Next.js')
where work_id = '4351ac61-58ea-436d-9716-1515d005fb09'
  and description like '%NEXT.JS%';

-- Card tags (works.used_tech) for every project.
update public.works
set used_tech = regexp_replace(
  regexp_replace(
    regexp_replace(
      regexp_replace(
        regexp_replace(
          regexp_replace(used_tech, '\mCss3\M', 'CSS3', 'g'),
          '\mEs6\+', 'ES6+', 'g'),
        '\mNEXT\.JS\M', 'Next.js', 'g'),
      'Framer\s*motion', 'Framer Motion', 'gi'),
    'Tailwind\s*CSS', 'Tailwind CSS', 'gi'),
  'Buy\s*Me\s*a\s*Coffee?', 'Buy Me a Coffee', 'gi');

-- Grouped tech stack in the modal (works.stack, jsonb) for every project.
update public.works
set stack = replace(replace(replace(replace(replace(stack::text,
  '"Css3"', '"CSS3"'),
  '"Es6+"', '"ES6+"'),
  '"Html5"', '"HTML5"'),
  '"NEXT.JS"', '"Next.js"'),
  '"AdobeXD"', '"Adobe XD"')::jsonb;

-- Check -------------------------------------------------------------------------
select w.slug, t.locale, t.project_name, t.description, w.used_tech, w.stack, t.sections
from public.works w
join public.work_translations t on t.work_id = w.id
order by w.sort_order, t.locale;
