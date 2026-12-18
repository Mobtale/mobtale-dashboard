import type { DashboardRole } from "../api/types/dashboard-role";

const homePaths: Record<DashboardRole, string> = {
  super_admin: "/admin",
  brand: "/brand/campaigns",
  publisher: "/publisher/earnings",
};

export function homePathForRole(role: DashboardRole): string {
  return homePaths[role];
}
