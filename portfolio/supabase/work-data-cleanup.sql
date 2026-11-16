-- One-off cleanup of project data: strips leading years from project titles,
-- fixes tech-tag spelling and reorders tags. Safe to run more than once.
-- Run this in the database SQL Editor.

-- "2023 / UI Design for Oaziz.cc" -> "UI Design for Oaziz.cc".
-- Accepts "/", "|", "·", "-", "–", "—" as the separator.
update public.work_translations
set project_name = regexp_replace(project_name, '^\s*(19|20)\d{2}\s*[/|·–—-]\s*', '')
where project_name ~ '^\s*(19|20)\d{2}\s*[/|·–—-]';

-- Tech tag cleanup (case-insensitive; already-correct values are left as is).
update public.works
set used_tech = regexp_replace(
  regexp_replace(
    regexp_replace(
      regexp_replace(used_tech, 'Framer\s*Motion', 'Framer Motion', 'gi'),
      'Tailwind\s*CSS', 'Tailwind CSS', 'gi'),
    'Buy\s*Me\s*a\s*Coffee?', 'Buy Me a Coffee', 'gi'),
  'Adobe\s*Photoshop', 'Photoshop', 'gi');

update public.works
set used_tech = regexp_replace(
  regexp_replace(used_tech, '\mCss3\M', 'CSS3', 'gi'),
  '\mEs6\+', 'ES6+', 'gi');

-- Most important tools first (cards show the first 3, the rest go behind "+N").
update public.works set used_tech = v.used_tech
from (values
  ('4351ac61-58ea-436d-9716-1515d005fb09', 'Next.js, Supabase, Tailwind CSS, Node.js, Express, Framer Motion, Buy Me a Coffee'),
  ('68982c8b25620391c1289f8c', 'Figma, Photoshop, Typography, Behance'),
  ('68982cd325620391cb289f8e', 'CSS3, ES6+, Animation, Grid'),
  ('68982d3525620391cb289f93', 'Figma, Photoshop, Typography, Behance'),
  ('68982d3525620391cb289f93_wave', 'Figma, Typography, Transparent, Behance')
) as v(id, used_tech)
where public.works.id = v.id;

-- Check the result:
select w.id, t.project_name, w.used_tech
from public.works w
join public.work_translations t on t.work_id = w.id and t.locale = 'en'
order by w.sort_order;
