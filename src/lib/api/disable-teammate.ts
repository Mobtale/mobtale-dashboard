import { backendPost } from "./backend-post";
import type { DashboardUser } from "./types/dashboard-user";

export function disableTeammate(token: string, userId: string): Promise<DashboardUser> {
  return backendPost<DashboardUser>(`/v1/dashboard/team/${encodeURIComponent(userId)}/disable`, token);
}
