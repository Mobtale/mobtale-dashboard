import type { PublisherCampaign } from "@/lib/api/types/publisher-campaign";
import { formatCount } from "@/lib/format/format-count";
import { formatDate } from "@/lib/format/format-date";
import { percentOf } from "@/lib/format/percent-of";
import { campaignPhaseTone } from "@/lib/publisher/campaign-phase-tone";
import type { CampaignFunnel } from "@/lib/publisher/campaign-funnel";
import { labelOf } from "@/lib/publisher/label-of";
import { StatusPill } from "./status-pill";

export function PublisherCampaignsTable({
  campaigns,
  funnels,
}: {
  campaigns: PublisherCampaign[];
  funnels: Map<string, CampaignFunnel> | undefined;
}) {
  if (campaigns.length === 0) return <p className="label">No campaigns here.</p>;
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Campaign</th>
            <th>Brand</th>
            <th>Format</th>
            <th>Placements</th>
            <th>Period</th>
            <th>User reward</th>
            <th>Impressions</th>
            <th>Verified</th>
            <th>Completion</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {campaigns.map((campaign) => {
            const funnel = funnels?.get(campaign.campaignId);
            return (
              <tr key={campaign.campaignId}>
                <td>
                  <strong>{campaign.name}</strong>
                  <div className="label">
                    <code>{campaign.campaignId}</code>
                  </div>
                </td>
                <td>{campaign.brandName}</td>
                <td>{labelOf(campaign.gigType)}</td>
                <td>
                  {campaign.placements.map((placement) => (
                    <div key={placement.placementId}>
                      {placement.name} <span className="label">{placement.appName}</span>
                    </div>
                  ))}
                </td>
                <td>
                  {formatDate(campaign.startsAt)} to {campaign.endsAt ? formatDate(campaign.endsAt) : "no end date"}
                </td>
                <td>{formatCount(campaign.rewardCredits)} credits</td>
                <td>{funnel ? formatCount(funnel.impressions) : "0"}</td>
                <td>{funnel ? formatCount(funnel.verified) : "0"}</td>
                <td>{funnel ? percentOf(funnel.verified, funnel.starts) : "—"}</td>
                <td>
                  <StatusPill text={labelOf(campaign.phase)} tone={campaignPhaseTone(campaign.phase)} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
