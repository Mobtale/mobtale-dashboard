import { reportQuery } from "../reports/report-query";
import type { ReportFilter } from "../reports/report-filter";
import { backendGet } from "./backend-get";
import type { DeliveryReport } from "./types/delivery-report";

export function getDeliveryReport(token: string, filter: ReportFilter): Promise<DeliveryReport> {
  return backendGet<DeliveryReport>(`/v1/dashboard/reports/delivery${reportQuery(filter)}`, token);
}
