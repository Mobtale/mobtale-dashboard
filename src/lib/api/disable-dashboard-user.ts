import { backendPost } from "./backend-post";
import type { DashboardUser } from "./types/dashboard-user";

export function disableDashboardUser(token: string, userId: string): Promise<DashboardUser> {
  return backendPost<DashboardUser>(`/v1/admin/dashboard-users/${encodeURIComponent(userId)}/disable`, token);
}
