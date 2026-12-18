import { isEnvironment } from "../tenants/is-environment";
import { addDays } from "./add-days";
import { dateInZone } from "./date-in-zone";
import { isDateString } from "./is-date-string";
import type { ReportFilter } from "./report-filter";
import type { ReportSearchParams } from "./report-search-params";

// Reads the filter from the page's query. A missing or malformed date falls
// back to the last defaultDays days, today included, in timeZone; the backend
// checks the rest, such as a range that runs backwards or is too long.
export function readReportFilter(
  params: ReportSearchParams,
  now: Date,
  timeZone: string,
  defaultDays: number,
): ReportFilter {
  const today = dateInZone(now, timeZone);
  const to = isDateString(params.to) ? params.to : today;
  const from = isDateString(params.from) ? params.from : addDays(to, 1 - defaultDays);
  const environment = params.environment;
  return isEnvironment(environment) ? { from, to, environment } : { from, to };
}
