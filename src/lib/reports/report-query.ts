import type { ReportFilter } from "./report-filter";

export function reportQuery(filter: ReportFilter): string {
  const params = new URLSearchParams({ from: filter.from, to: filter.to });
  if (filter.environment) params.set("environment", filter.environment);
  return `?${params.toString()}`;
}
