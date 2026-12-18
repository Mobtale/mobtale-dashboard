import { backendPost } from "./backend-post";
import type { AdminCampaign } from "./types/admin-campaign";
import type { CreateCampaignRequest } from "./types/create-campaign-request";

export function createCampaign(token: string, request: CreateCampaignRequest): Promise<AdminCampaign> {
  return backendPost<AdminCampaign>("/v1/admin/campaigns", token, request);
}
