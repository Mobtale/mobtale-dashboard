import type { CampaignAction } from "../campaigns/campaign-action";
import { backendPost } from "./backend-post";
import type { AdminCampaign } from "./types/admin-campaign";

export function changeCampaignStatus(
  token: string,
  campaignId: string,
  action: CampaignAction,
): Promise<AdminCampaign> {
  return backendPost<AdminCampaign>(`/v1/admin/campaigns/${encodeURIComponent(campaignId)}/${action}`, token);
}
