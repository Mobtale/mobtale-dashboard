import { reportQuery } from "../reports/report-query";
import type { ReportFilter } from "../reports/report-filter";
import { backendGet } from "./backend-get";
import type { EventSummaries } from "./types/event-summaries";

export function getEventSummaries(token: string, filter: ReportFilter): Promise<EventSummaries> {
  return backendGet<EventSummaries>(`/v1/dashboard/reports/events${reportQuery(filter)}`, token);
}
