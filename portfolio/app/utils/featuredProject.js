// The "Featured project" card above Experience. The cover image and the
// "Read more" modal come from this project's data (matched by slug); the
// card copy below is written for the card. The project is left out of the
// Work list so it doesn't show twice.

export const FEATURED_PROJECT_SLUG = 'myspeak';
export const FEATURED_PROJECT_URL = 'https://myspeak.team';

export const FEATURED_PROJECT_TAGS = [
  'Next.js',
  'Node.js',
  'Express',
  'Socket.IO',
  'Agora RTC',
  'Supabase',
];

export const FEATURED_PROJECT_COPY = {
  en: {
    heading: 'Featured project',
    label: 'Development · Founder',
    status: 'Live',
    title: 'Myspeak',
    description:
      'A real-time voice room platform for gamers. Pick a room and start talking right away, with no account needed. I designed it, built the frontend and backend, and handle the deployment.',
    highlights: [
      'Live presence, chat and typing over Socket.IO',
      'Voice through Agora RTC with server-signed tokens',
      'One seat per person, even across tabs and reconnects',
      'Admin tools: room passcodes, kick, drag-to-reorder',
    ],
    highlightsLabel: 'Highlights',
    readMore: 'Read more',
    visitSite: 'Visit live site',
  },
  ko: {
    heading: '대표 프로젝트',
    label: '개발 · 창업자',
    status: '운영 중',
    title: 'Myspeak',
    description:
      '게이머를 위한 실시간 음성 채팅방 플랫폼입니다. 계정 없이 방을 고르고 바로 대화할 수 있습니다. 직접 디자인하고 프론트엔드와 백엔드를 개발했으며, 배포와 운영까지 맡고 있습니다.',
    highlights: [
      'Socket.IO로 실시간 접속 상태, 채팅, 입력 중 표시',
      '서버에서 서명한 토큰으로 Agora RTC 음성 연결',
      '여러 탭이나 재접속에서도 한 사람당 한 자리',
      '관리자 도구: 방 비밀번호, 강퇴, 드래그로 순서 변경',
    ],
    highlightsLabel: '주요 기능',
    readMore: '자세히 보기',
    visitSite: '사이트 방문',
  },
};
