// URL slugs for project modals: https://oaziz.cc/?project=<slug>

export const PROJECT_QUERY_PARAM = 'project';

// "Glowing Perfume" -> "glowing-perfume". Latin letters and digits only, so
// the slug is built from the English title (Korean titles would come out empty).
export function slugify(value) {
  return String(value || '')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// A stored `works.slug` wins; otherwise one is made from the English title.
// Duplicates get "-2", "-3"... so every project stays reachable.
export function assignWorkSlugs(items) {
  const used = new Set();

  return items.map(({ storedSlug, englishName, fallbackId }) => {
    const base = slugify(storedSlug) || slugify(englishName) || slugify(fallbackId);
    let slug = base;
    let suffix = 2;

    while (used.has(slug)) {
      slug = `${base}-${suffix}`;
      suffix += 1;
    }

    used.add(slug);
    return slug;
  });
}
