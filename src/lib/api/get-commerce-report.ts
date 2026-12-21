import { reportQuery } from "../reports/report-query";
import type { ReportFilter } from "../reports/report-filter";
import { backendGet } from "./backend-get";
import type { CommerceReport } from "./types/commerce-report";

export function getCommerceReport(token: string, filter: ReportFilter): Promise<CommerceReport> {
  return backendGet<CommerceReport>(`/v1/dashboard/reports/commerce${reportQuery(filter)}`, token);
}
