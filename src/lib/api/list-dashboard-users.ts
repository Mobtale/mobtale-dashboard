import { backendGet } from "./backend-get";
import type { DashboardUserPage } from "./types/dashboard-user-page";

export function listDashboardUsers(token: string, after?: string): Promise<DashboardUserPage> {
  const query = after ? `?after=${encodeURIComponent(after)}` : "";
  return backendGet<DashboardUserPage>(`/v1/admin/dashboard-users${query}`, token);
}
