export function formatDateRange(start, end, locale = 'en') {
  const format = (dateStr) => {
    const date = new Date(dateStr);

    return date.toLocaleString(locale === 'ko' ? 'ko-KR' : 'en-US', {
      year: 'numeric',
      month: 'short',
    });
  };

  const startFormatted = format(start);
  const endFormatted = end
    ? format(end)
    : locale === 'ko'
      ? '현재'
      : 'Present';

  return locale === 'ko'
    ? `${startFormatted} ~ ${endFormatted}`
    : `${startFormatted} - ${endFormatted}`;
}