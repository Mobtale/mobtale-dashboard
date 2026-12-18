import { backendPost } from "./backend-post";
import type { AdminCampaign } from "./types/admin-campaign";
import type { FundCampaignRequest } from "./types/fund-campaign-request";

export function fundCampaign(token: string, campaignId: string, request: FundCampaignRequest): Promise<AdminCampaign> {
  return backendPost<AdminCampaign>(`/v1/admin/campaigns/${encodeURIComponent(campaignId)}/fund`, token, request);
}
