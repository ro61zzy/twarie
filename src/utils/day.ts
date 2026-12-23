/**
 * Formats a date as YYYY-MM-DD in the learner's own time zone, `daysLater` days on.
 * Days in this format sort correctly as plain text.
 */
export function toDay(date: Date, daysLater = 0) {
  const day = new Date(date.getFullYear(), date.getMonth(), date.getDate() + daysLater);
  const month = String(day.getMonth() + 1).padStart(2, '0');
  return `${day.getFullYear()}-${month}-${String(day.getDate()).padStart(2, '0')}`;
}
