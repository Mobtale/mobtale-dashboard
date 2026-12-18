import { displayTimeZone } from "./display-time-zone";

const dateTime = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: displayTimeZone,
});

export function formatDateTime(iso: string): string {
  return dateTime.format(new Date(iso));
}
