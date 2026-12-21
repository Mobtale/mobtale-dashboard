import { reportQuery } from "../reports/report-query";
import type { ReportFilter } from "../reports/report-filter";
import { backendGet } from "./backend-get";
import type { EarningsReport } from "./types/earnings-report";

export function getEarningsReport(token: string, filter: ReportFilter): Promise<EarningsReport> {
  return backendGet<EarningsReport>(`/v1/dashboard/reports/earnings${reportQuery(filter)}`, token);
}
