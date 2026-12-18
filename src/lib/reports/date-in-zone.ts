const dateParts = (timeZone: string) =>
  new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" });

// The calendar date, as YYYY-MM-DD, that the instant falls on in timeZone.
export function dateInZone(instant: Date, timeZone: string): string {
  return dateParts(timeZone).format(instant);
}
