export function formatDateRange(start, end) {
  const format = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleString('en-US', {
      month: 'short',
      year: 'numeric',
    });
  };

  const startFormatted = format(start);
  const endFormatted = end ? format(end) : 'Present';

  return `${startFormatted} - ${endFormatted}`;
}