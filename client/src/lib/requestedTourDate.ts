/** Calendar dates for tours in Thailand, independent of the visitor's timezone. */
export function thailandDate(now = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Bangkok",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const part = (type: string) => parts.find(p => p.type === type)!.value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}

export function parseRequestedTourDate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T12:00:00Z`);
  return Number.isFinite(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
    ? date
    : null;
}

export function minimumRequestedTourDate(now = new Date()): string {
  const date = parseRequestedTourDate(thailandDate(now))!;
  // Preserve the existing two-calendar-day buffer for 24-hour notice.
  date.setUTCDate(date.getUTCDate() + 2);
  return date.toISOString().slice(0, 10);
}

export function isEligibleRequestedTourDate(
  value: string,
  now = new Date()
): boolean {
  return (
    !!parseRequestedTourDate(value) && value >= minimumRequestedTourDate(now)
  );
}
