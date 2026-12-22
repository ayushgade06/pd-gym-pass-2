const DAY_MS = 86_400_000;

/** Thursday of the ISO week containing a UTC date; its year is the ISO week-year. */
function isoThursday(date) {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const weekday = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - weekday);
  return d;
}

/** ISO 8601 week-numbering year of a UTC date. */
export function isoWeekYear(date) {
  return isoThursday(date).getUTCFullYear();
}

/** ISO 8601 week number (1-53) of a UTC date. */
export function isoWeek(date) {
  const d = isoThursday(date);
  const yearStart = Date.UTC(d.getUTCFullYear(), 0, 1);
  return Math.ceil(((d.getTime() - yearStart) / DAY_MS + 1) / 7);
}

/**
 * Week code printed on a member card, like `2027-W05`.
 * Uses the ISO week-year, so early-January days that belong to the last ISO
 * week of the previous year get that year (e.g. `2026-W53`).
 */
export function weekCode(date) {
  return `${isoWeekYear(date)}-W${String(isoWeek(date)).padStart(2, "0")}`;
}
