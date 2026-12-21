import { addDays } from "../reports/add-days";
import type { ReportFilter } from "../reports/report-filter";

// The last days days up to today, today included, keeping the environment.
export function presetFilter(today: string, days: number, environment?: ReportFilter["environment"]): ReportFilter {
  const filter: ReportFilter = { from: addDays(today, 1 - days), to: today };
  return environment ? { ...filter, environment } : filter;
}
