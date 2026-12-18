import { reportQuery } from "../reports/report-query";
import type { ReportFilter } from "../reports/report-filter";
import { backendGet } from "./backend-get";
import type { CampaignPerformance } from "./types/campaign-performance";

export function getCampaignPerformance(token: string, filter: ReportFilter): Promise<CampaignPerformance> {
  return backendGet<CampaignPerformance>(`/v1/dashboard/reports/performance${reportQuery(filter)}`, token);
}
