import type { CampaignPerformance } from "../api/types/campaign-performance";
import type { CampaignFunnel } from "./campaign-funnel";
import { countBy } from "./count-by";

// The funnel's counts added up per campaign across days, apps and environments.
export function funnelByCampaign(report: CampaignPerformance | undefined): Map<string, CampaignFunnel> {
  const groups = countBy(
    report?.rows ?? [],
    (row) => row.campaignId,
    (row) => ({
      impressions: row.impressions,
      starts: row.starts,
      verified: row.verified,
      rejected: row.rejected,
      reversed: row.reversed,
    }),
  );
  return new Map(groups.map((group) => [group.key, group.counts]));
}
