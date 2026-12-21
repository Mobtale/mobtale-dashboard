import type { DashboardRole } from "../api/types/dashboard-role";

// Where each role's own pages live: notifications and support sit under it.
const basePaths: Record<DashboardRole, string> = {
  super_admin: "/admin",
  brand: "/brand",
  publisher: "/publisher",
};

export function roleBasePath(role: DashboardRole): string {
  return basePaths[role];
}
