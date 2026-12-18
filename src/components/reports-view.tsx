import { ActionNoticeBanner } from "@/components/action-notice-banner";
import { EventSummariesTable } from "@/components/event-summaries-table";
import { PerformanceTable } from "@/components/performance-table";
import { PerformanceTotals } from "@/components/performance-totals";
import { ReportFilterForm } from "@/components/report-filter-form";
import { getCampaignPerformance } from "@/lib/api/get-campaign-performance";
import { getEventSummaries } from "@/lib/api/get-event-summaries";
import { loadReport } from "@/lib/reports/load-report";
import type { ReportFilter } from "@/lib/reports/report-filter";

// The backend scopes both reports to the caller's role; this view shows whatever comes back.
export async function ReportsView({ path, token, filter }: { path: string; token: string; filter: ReportFilter }) {
  const [performance, events] = await Promise.all([
    loadReport(() => getCampaignPerformance(token, filter)),
    loadReport(() => getEventSummaries(token, filter)),
  ]);
  return (
    <>
      <h1>Reports</h1>
      <ReportFilterForm path={path} filter={filter} />
      <section className="report">
        <h2>Campaign funnel</h2>
        {"notice" in performance ? (
          <ActionNoticeBanner notice={performance.notice} />
        ) : (
          <>
            <PerformanceTotals totals={performance.data.totals} />
            <PerformanceTable report={performance.data} />
          </>
        )}
      </section>
      <section className="report">
        <h2>SDK events by day</h2>
        {"notice" in events ? (
          <ActionNoticeBanner notice={events.notice} />
        ) : (
          <EventSummariesTable summaries={events.data} />
        )}
      </section>
    </>
  );
}
