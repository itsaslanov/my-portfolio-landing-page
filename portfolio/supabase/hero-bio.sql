-- Hero bio (EN / KO). The hero shows site_profile_translations.about for the
-- published profile; "myspeak.team" in it is turned into a link by the code.
-- Run in the Supabase SQL Editor. Safe to run more than once.

update public.site_profile_translations t
set about = v.about
from (values
  ('en', 'I build real-time web apps with Next.js, Node.js, Socket.IO and Supabase, and design them in Figma first. My latest project is myspeak.team, a voice-room platform for gamers that I designed, built and run on my own. Based in Busan, studying Business Administration.'),
  ('ko', 'Next.js, Node.js, Socket.IO, Supabase로 실시간 웹 앱을 만들고, 개발 전에 Figma로 먼저 디자인합니다. 최근 프로젝트는 게이머를 위한 음성 채팅방 플랫폼 myspeak.team으로, 기획부터 디자인, 개발, 운영까지 혼자 맡고 있습니다. 부산에 살며 경영학을 공부하고 있습니다.')
) as v(locale, about)
where t.locale = v.locale
  and t.profile_id = (
    select id from public.site_profile
    where is_published = true
    order by updated_at desc
    limit 1
  );

-- Check:
select locale, about from public.site_profile_translations order by locale;
