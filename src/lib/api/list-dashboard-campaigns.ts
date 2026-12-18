import { backendGet } from "./backend-get";
import type { AdminCampaignPage } from "./types/admin-campaign-page";

export function listDashboardCampaigns(token: string, cursor?: string): Promise<AdminCampaignPage> {
  const query = cursor ? `?cursor=${encodeURIComponent(cursor)}` : "";
  return backendGet<AdminCampaignPage>(`/v1/dashboard/campaigns${query}`, token);
}
