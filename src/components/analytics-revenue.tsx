import type { EarningsReport } from "@/lib/api/types/earnings-report";
import { formatCount } from "@/lib/format/format-count";
import { formatPaise } from "@/lib/format/format-paise";
import { daySeries } from "@/lib/publisher/day-series";
import type { ReportFilter } from "@/lib/reports/report-filter";
import { EarningsByPlacementTable } from "./earnings-by-placement-table";
import { EarningsRateCards } from "./earnings-rate-cards";
import { LineChart } from "./line-chart";
import { StatCard } from "./stat-card";

export function AnalyticsRevenue({ earnings, filter }: { earnings: EarningsReport; filter: ReportFilter }) {
  const t = earnings.totals;
  return (
    <>
      <div className="cards">
        <StatCard label="Your earnings" value={formatPaise(t.earnedPaise)} hint="Share of verified engagements" />
        <StatCard label="Verified engagements" value={formatCount(t.verified)} hint="That still stand" />
        <StatCard
          label="Taken back"
          value={formatPaise(t.reversedPaise)}
          hint={`${formatCount(t.reversed)} reversed`}
        />
        <EarningsRateCards report={earnings} />
      </div>
      <section className="card panel" style={{ marginTop: 12 }}>
        <h2>Earnings per day</h2>
        <LineChart
          label="Your earnings"
          formatValue={formatPaise}
          points={daySeries(
            filter.from,
            filter.to,
            earnings.days.map((day) => ({ day: day.day, value: day.earnedPaise })),
          )}
        />
      </section>
      <h2>Earnings by placement</h2>
      <EarningsByPlacementTable report={earnings} />
    </>
  );
}
