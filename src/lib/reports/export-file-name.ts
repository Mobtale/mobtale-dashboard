import type { ReportFilter } from "./report-filter";

export function exportFileName(filter: ReportFilter): string {
  return `events-${filter.from}-${filter.to}.csv`;
}
