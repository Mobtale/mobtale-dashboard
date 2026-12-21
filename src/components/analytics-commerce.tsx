import type { CommerceReport } from "@/lib/api/types/commerce-report";
import { formatBasisPoints } from "@/lib/format/format-basis-points";
import { formatCount } from "@/lib/format/format-count";
import { formatPaise } from "@/lib/format/format-paise";
import { daySeries } from "@/lib/publisher/day-series";
import type { ReportFilter } from "@/lib/reports/report-filter";
import { LineChart } from "./line-chart";
import { StatCard } from "./stat-card";

export function AnalyticsCommerce({ commerce, filter }: { commerce: CommerceReport; filter: ReportFilter }) {
  const t = commerce.totals;
  const missing = t.confirmedRedemptions - t.ordersWithTotal;
  return (
    <>
      <div className="cards">
        <StatCard label="Sales with credits" value={formatPaise(t.orderTotalPaise)} hint="Order totals you sent" />
        <StatCard
          label="Orders with credits"
          value={formatCount(t.confirmedRedemptions)}
          hint="Confirmed redemptions"
        />
        <StatCard
          label="Average order"
          value={t.averageOrderPaise === undefined ? "—" : formatPaise(t.averageOrderPaise)}
          hint="Across orders with a total"
        />
        <StatCard label="Credits spent" value={formatPaise(t.redeemedPaise)} hint="Worth of credits used" />
        <StatCard
          label="Paid with credits"
          value={formatBasisPoints(t.creditShareBasisPoints)}
          hint="Share of order value"
        />
      </div>
      <section className="card panel" style={{ marginTop: 12 }}>
        <h2>Sales with credits per day</h2>
        <LineChart
          label="Sales with credits"
          formatValue={formatPaise}
          points={daySeries(
            filter.from,
            filter.to,
            commerce.days.map((day) => ({ day: day.day, value: day.orderTotalPaise })),
          )}
        />
      </section>
      <p className="label">
        Counted on the day each redemption was confirmed.
        {missing > 0
          ? ` ${formatCount(missing)} of ${formatCount(t.confirmedRedemptions)} orders came without a total, so sales and the average leave them out. Send orderTotalPaise when you confirm a redemption to include them.`
          : " Send orderTotalPaise when you confirm a redemption to include an order's value here."}
      </p>
    </>
  );
}
