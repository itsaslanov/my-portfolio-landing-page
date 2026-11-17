// One order for social links everywhere (profile card, footer).
// Links not listed keep their original order after these.
const LINK_ORDER = ['github.com', 'linkedin.com', 'instagram.com'];

function linkRank(link) {
  const index = LINK_ORDER.findIndex((host) => String(link).includes(host));
  return index === -1 ? LINK_ORDER.length : index;
}

export function sortSocialLinks(social = []) {
  return [...social].sort((a, b) => linkRank(a.link) - linkRank(b.link));
}
