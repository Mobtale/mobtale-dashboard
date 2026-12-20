import type { AdminCampaign } from "../api/types/admin-campaign";
import { isRefundPending } from "./is-refund-pending";

export function campaignStatusLabel(campaign: Pick<AdminCampaign, "status" | "refundedAt">): string {
  return isRefundPending(campaign) ? "ended, refund pending" : campaign.status;
}
