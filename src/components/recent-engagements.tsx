import type { PublisherEngagement } from "@/lib/api/types/publisher-engagement";
import { formatDateTime } from "@/lib/format/format-date-time";
import { formatPaise } from "@/lib/format/format-paise";
import { engagementStatusTone } from "@/lib/publisher/engagement-status-tone";
import { labelOf } from "@/lib/publisher/label-of";
import { StatusPill } from "./status-pill";

export function RecentEngagements({ engagements }: { engagements: PublisherEngagement[] }) {
  if (engagements.length === 0) return <p className="label">No engagements yet.</p>;
  return (
    <div className="rows">
      {engagements.map((engagement) => (
        <div className="row-item" key={engagement.engagementId}>
          <span>
            <strong>{engagement.campaignName || engagement.campaignId}</strong>{" "}
            <span className="label">{engagement.brandName}</span>
            <div className="label">
              {engagement.placementName || engagement.placementId} · {formatDateTime(engagement.startedAt)}
              {engagement.earnedPaise > 0 ? ` · ${formatPaise(engagement.earnedPaise)}` : ""}
            </div>
          </span>
          <StatusPill text={labelOf(engagement.status)} tone={engagementStatusTone(engagement.status)} />
        </div>
      ))}
    </div>
  );
}
