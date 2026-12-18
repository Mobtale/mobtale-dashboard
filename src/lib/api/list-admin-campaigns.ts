import { backendGet } from "./backend-get";
import type { AdminCampaignPage } from "./types/admin-campaign-page";

export function listAdminCampaigns(token: string, cursor?: string): Promise<AdminCampaignPage> {
  const query = cursor ? `?cursor=${encodeURIComponent(cursor)}` : "";
  return backendGet<AdminCampaignPage>(`/v1/admin/campaigns${query}`, token);
}
