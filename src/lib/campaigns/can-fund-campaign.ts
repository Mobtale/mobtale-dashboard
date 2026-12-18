import type { CampaignStatus } from "../api/types/campaign-status";

export function canFundCampaign(status: CampaignStatus): boolean {
  return status !== "ended";
}
