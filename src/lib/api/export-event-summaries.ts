import { reportQuery } from "../reports/report-query";
import type { ReportFilter } from "../reports/report-filter";
import { backendGetText } from "./backend-get-text";

export function exportEventSummaries(token: string, filter: ReportFilter): Promise<string> {
  return backendGetText(`/v1/dashboard/reports/events/export${reportQuery(filter)}`, token, "text/csv");
}
