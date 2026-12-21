import { displayTimeZone } from "./display-time-zone";

const date = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: displayTimeZone });

export function formatDate(iso: string): string {
  return date.format(new Date(iso));
}
