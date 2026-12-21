import type { PublisherEngagement } from "@/lib/api/types/publisher-engagement";
import { formatCount } from "@/lib/format/format-count";
import { formatDateTime } from "@/lib/format/format-date-time";
import { formatPaise } from "@/lib/format/format-paise";
import { engagementStatusTone } from "@/lib/publisher/engagement-status-tone";
import { labelOf } from "@/lib/publisher/label-of";
import { StatusPill } from "./status-pill";

export function EngagementsTable({ engagements }: { engagements: PublisherEngagement[] }) {
  if (engagements.length === 0) return <p className="label">No engagements here.</p>;
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Engagement</th>
            <th>Started</th>
            <th>Finished</th>
            <th>Placement</th>
            <th>Campaign</th>
            <th>User reward</th>
            <th>Your share</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {engagements.map((e) => (
            <tr key={e.engagementId}>
              <td>
                <code>{e.engagementId}</code>
                <div className="label">{labelOf(e.environment)}</div>
              </td>
              <td>{formatDateTime(e.startedAt)}</td>
              <td>{e.completedAt ? formatDateTime(e.completedAt) : "—"}</td>
              <td>
                {e.placementName || e.placementId}
                <div className="label">{e.appName || e.appId}</div>
              </td>
              <td>
                {e.campaignName || e.campaignId}
                <div className="label">{e.brandName}</div>
              </td>
              <td>{formatCount(e.rewardCredits)} credits</td>
              <td>{e.earnedPaise > 0 ? formatPaise(e.earnedPaise) : "—"}</td>
              <td>
                <StatusPill text={labelOf(e.status)} tone={engagementStatusTone(e.status)} />
                {e.reversalReason ? <div className="label">{labelOf(e.reversalReason)}</div> : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
