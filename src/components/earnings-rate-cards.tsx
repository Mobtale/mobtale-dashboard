import type { EarningsReport } from "@/lib/api/types/earnings-report";
import { formatCount } from "@/lib/format/format-count";
import { formatPaise } from "@/lib/format/format-paise";
import { StatCard } from "./stat-card";

// The backend works out both rates; with nothing to divide by it sends none.
export function EarningsRateCards({ report }: { report: EarningsReport }) {
  const perVerified = report.totals.earnedPerVerifiedPaise;
  const perThousand = report.earnedPerThousandImpressionsPaise;
  return (
    <>
      <StatCard
        label="Per verified engagement"
        value={perVerified === undefined ? "—" : formatPaise(perVerified)}
        hint="Your average share"
      />
      <StatCard
        label="Per 1,000 impressions"
        value={perThousand === undefined ? "—" : formatPaise(perThousand)}
        hint={`${formatCount(report.impressions)} impressions`}
      />
    </>
  );
}
