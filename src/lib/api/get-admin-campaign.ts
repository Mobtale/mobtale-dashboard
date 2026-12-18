import { backendGet } from "./backend-get";
import type { AdminCampaign } from "./types/admin-campaign";

export function getAdminCampaign(token: string, campaignId: string): Promise<AdminCampaign> {
  return backendGet<AdminCampaign>(`/v1/admin/campaigns/${encodeURIComponent(campaignId)}`, token);
}
