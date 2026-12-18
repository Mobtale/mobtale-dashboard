import { StatCard } from "@/components/stat-card";
import type { PerformanceCounts } from "@/lib/api/types/performance-counts";
import { formatPaise } from "@/lib/format/format-paise";

const count = new Intl.NumberFormat("en-IN");

// Spend and cost per verified engagement come from the backend, which leaves them out for publishers.
export function PerformanceTotals({ totals }: { totals: PerformanceCounts }) {
  return (
    <div className="cards">
      <StatCard label="Served" value={count.format(totals.served)} />
      <StatCard label="Impressions" value={count.format(totals.impressions)} />
      <StatCard label="Started" value={count.format(totals.starts)} />
      <StatCard label="Verified" value={count.format(totals.verified)} />
      <StatCard label="Reversed" value={count.format(totals.reversed)} />
      {totals.spentPaise !== undefined && <StatCard label="Spent" value={formatPaise(totals.spentPaise)} />}
      {totals.spentPaise !== undefined && (
        <StatCard
          label="Cost per verified engagement"
          value={totals.cpvePaise !== undefined ? formatPaise(totals.cpvePaise) : "None verified"}
        />
      )}
    </div>
  );
}
