import type { CampaignPerformance } from "@/lib/api/types/campaign-performance";
import { formatCount } from "@/lib/format/format-count";
import { percentOf } from "@/lib/format/percent-of";
import { countsByDay } from "@/lib/publisher/counts-by-day";
import { daySeries } from "@/lib/publisher/day-series";
import type { ReportFilter } from "@/lib/reports/report-filter";
import { FunnelBars } from "./funnel-bars";
import { LineChart } from "./line-chart";
import { PerformanceTable } from "./performance-table";
import { StatCard } from "./stat-card";

export function AnalyticsEngagement({
  performance,
  filter,
}: {
  performance: CampaignPerformance;
  filter: ReportFilter;
}) {
  const t = performance.totals;
  const decided = t.verified + t.reversed + t.rejected;
  return (
    <>
      <div className="cards">
        <StatCard label="Engagements started" value={formatCount(t.starts)} hint="Gigs users began" />
        <StatCard label="Verified" value={formatCount(t.verified)} hint="Accepted and not reversed" />
        <StatCard label="Rejected" value={formatCount(t.rejected)} hint="Completions Mobtale refused" />
        <StatCard label="Reversed" value={formatCount(t.reversed)} hint="Verified, then taken back" />
        <StatCard label="Completion rate" value={percentOf(t.verified, t.starts)} hint="Verified out of started" />
        <StatCard label="Verification rate" value={percentOf(t.verified, decided)} hint="Verified out of submitted" />
      </div>
      <div className="two-col">
        <section className="card panel">
          <h2>Engagement funnel</h2>
          <FunnelBars
            steps={[
              { label: "Served", value: t.served },
              { label: "Impressions", value: t.impressions },
              { label: "Started", value: t.starts },
              { label: "Verified", value: t.verified },
            ]}
          />
        </section>
        <section className="card panel">
          <h2>Verified per day</h2>
          <LineChart
            label="Verified engagements"
            formatValue={formatCount}
            points={daySeries(
              filter.from,
              filter.to,
              countsByDay(performance.rows, (row) => row.verified),
            )}
          />
        </section>
      </div>
      <h2>By day and campaign</h2>
      <PerformanceTable report={performance} />
    </>
  );
}
