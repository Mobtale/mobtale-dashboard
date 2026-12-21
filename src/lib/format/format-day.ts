const day = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });

// Formats a YYYY-MM-DD date as "21 Dec"; the date is already in the business time zone.
export function formatDay(date: string): string {
  return day.format(new Date(`${date}T00:00:00Z`));
}
