import type { AdminCampaign } from "../api/types/admin-campaign";

export function isRefundPending(campaign: Pick<AdminCampaign, "status" | "refundedAt">): boolean {
  return campaign.status === "ended" && campaign.refundedAt === undefined;
}
