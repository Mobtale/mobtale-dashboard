import type { CampaignPerformance } from "@/lib/api/types/campaign-performance";
import type { DeliveryReport } from "@/lib/api/types/delivery-report";
import { formatCount } from "@/lib/format/format-count";
import { percentOf } from "@/lib/format/percent-of";
import { countBy } from "@/lib/publisher/count-by";
import { countsByDay } from "@/lib/publisher/counts-by-day";
import { daySeries } from "@/lib/publisher/day-series";
import type { ReportFilter } from "@/lib/reports/report-filter";
import { LineChart } from "./line-chart";
import { StatCard } from "./stat-card";

export function AnalyticsDelivery({
  delivery,
  performance,
  filter,
}: {
  delivery: DeliveryReport;
  performance: CampaignPerformance | undefined;
  filter: ReportFilter;
}) {
  const t = delivery.totals;
  const placements = countBy(
    delivery.rows,
    (row) => row.placementId,
    (row) => ({
      requests: row.requests,
      filled: row.filled,
      noGigs: row.noGigs,
      dailyCapReached: row.dailyCapReached,
      paused: row.paused,
      served: row.served,
    }),
  );
  return (
    <>
      <div className="cards">
        <StatCard label="Ad requests" value={formatCount(t.requests)} hint="Requests your apps sent" />
        <StatCard label="Filled requests" value={formatCount(t.filled)} hint="Got at least one gig" />
        <StatCard label="Fill rate" value={percentOf(t.filled, t.requests)} hint="Filled out of requested" />
        <StatCard label="Gigs served" value={formatCount(t.served)} hint="Up to three per request" />
        <StatCard
          label="Impressions"
          value={performance ? formatCount(performance.totals.impressions) : "—"}
          hint="Gigs your SDK showed"
        />
        <StatCard
          label="Display rate"
          value={performance ? percentOf(performance.totals.impressions, t.served) : "—"}
          hint="Shown out of served"
        />
      </div>
      <div className="two-col">
        <section className="card panel">
          <h2>Ad requests per day</h2>
          <LineChart
            label="Ad requests"
            formatValue={formatCount}
            points={daySeries(
              filter.from,
              filter.to,
              countsByDay(delivery.rows, (row) => row.requests),
            )}
          />
        </section>
        <section className="card panel">
          <h2>Why requests went unfilled</h2>
          <div className="rows">
            <div className="row-item">
              <span>No campaign could serve</span>
              <strong>{formatCount(t.noGigs)}</strong>
            </div>
            <div className="row-item">
              <span>The user reached a daily limit</span>
              <strong>{formatCount(t.dailyCapReached)}</strong>
            </div>
            <div className="row-item">
              <span>Mobtale paused delivery</span>
              <strong>{formatCount(t.paused)}</strong>
            </div>
          </div>
        </section>
      </div>
      <h2>By placement</h2>
      {placements.length === 0 ? (
        <p className="label">No ad requests in this range.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Placement</th>
                <th>Application</th>
                <th>Requests</th>
                <th>Fill rate</th>
                <th>Served</th>
                <th>No gigs</th>
                <th>Daily limit</th>
                <th>Paused</th>
              </tr>
            </thead>
            <tbody>
              {placements.map(({ key, first, counts }) => (
                <tr key={key}>
                  <td>{first.placementName || first.placementId}</td>
                  <td>{first.appName || first.appId}</td>
                  <td>{formatCount(counts.requests)}</td>
                  <td>{percentOf(counts.filled, counts.requests)}</td>
                  <td>{formatCount(counts.served)}</td>
                  <td>{formatCount(counts.noGigs)}</td>
                  <td>{formatCount(counts.dailyCapReached)}</td>
                  <td>{formatCount(counts.paused)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
