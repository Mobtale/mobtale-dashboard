import { reportQuery } from "../reports/report-query";
import type { ReportFilter } from "../reports/report-filter";
import { backendGet } from "./backend-get";
import type { AudienceReport } from "./types/audience-report";

export function getAudienceReport(token: string, filter: ReportFilter): Promise<AudienceReport> {
  return backendGet<AudienceReport>(`/v1/dashboard/reports/audience${reportQuery(filter)}`, token);
}
