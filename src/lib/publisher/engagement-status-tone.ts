import type { PublisherEngagementStatus } from "../api/types/publisher-engagement-status";

const tones: Record<PublisherEngagementStatus, "good" | "warn" | "bad" | "neutral"> = {
  started: "warn",
  verified: "good",
  rejected: "bad",
  reversed: "bad",
};

export function engagementStatusTone(status: PublisherEngagementStatus): "good" | "warn" | "bad" | "neutral" {
  return tones[status];
}
