// Project detail fields (year, status, stack, sections). Shared by the API,
// the admin form and the detail modal so they read/write the same shapes:
//   stack:    [{ group: 'Frontend', items: ['Next.js', 'Tailwind CSS'] }]
//   sections: [{ title: 'What I built', body: '...' }]

export const WORK_STATUS_OPTIONS = [
  { value: 'live', labels: { en: 'Live', ko: '운영 중' } },
  { value: 'in_progress', labels: { en: 'In progress', ko: '진행 중' } },
  { value: 'archived', labels: { en: 'Archived', ko: '보관됨' } },
];

export function normalizeWorkStatus(value) {
  return WORK_STATUS_OPTIONS.some((option) => option.value === value)
    ? value
    : null;
}

export function getWorkStatusLabel(value, locale = 'en') {
  const option = WORK_STATUS_OPTIONS.find((item) => item.value === value);
  return option ? option.labels[locale] || option.labels.en : '';
}

export function cleanYear(value) {
  if (value === null || value === undefined || value === '') return null;
  const number = Number(value);
  return Number.isInteger(number) && number >= 1990 && number <= 2100
    ? number
    : null;
}

function cleanString(value) {
  return typeof value === 'string' ? value.trim() : '';
}

export function cleanStack(value) {
  if (!Array.isArray(value)) return [];

  return value
    .map((group) => ({
      group: cleanString(group?.group),
      items: Array.isArray(group?.items)
        ? group.items.map(cleanString).filter(Boolean)
        : [],
    }))
    .filter((group) => group.items.length > 0);
}

export function cleanSections(value) {
  if (!Array.isArray(value)) return [];

  return value
    .map((section) => ({
      title: cleanString(section?.title),
      body: cleanString(section?.body),
    }))
    .filter((section) => section.title || section.body);
}

// ---- Admin text formats ------------------------------------------------

// One group per line: "Frontend: Next.js, Tailwind CSS".
// A line without "Group:" becomes an ungrouped row.
export function parseStackText(text) {
  return cleanStack(
    String(text || '')
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const colon = line.indexOf(':');
        const group = colon > -1 ? line.slice(0, colon) : '';
        const items = (colon > -1 ? line.slice(colon + 1) : line).split(',');
        return { group, items };
      })
  );
}

export function stackToText(stack) {
  return cleanStack(stack)
    .map((group) =>
      group.group
        ? `${group.group}: ${group.items.join(', ')}`
        : group.items.join(', ')
    )
    .join('\n');
}

// Blocks separated by a blank line; first line is the title, the rest the body.
export function parseSectionsText(text) {
  return cleanSections(
    String(text || '')
      .split(/\n\s*\n/)
      .map((block) => {
        const [title, ...body] = block.trim().split('\n');
        return { title, body: body.join(' ') };
      })
  );
}

export function sectionsToText(sections) {
  return cleanSections(sections)
    .map((section) => [section.title, section.body].filter(Boolean).join('\n'))
    .join('\n\n');
}
