import { backendGet } from "./backend-get";
import type { DashboardAppList } from "./types/dashboard-app-list";

export function listDashboardApps(token: string): Promise<DashboardAppList> {
  return backendGet<DashboardAppList>("/v1/dashboard/apps", token);
}
