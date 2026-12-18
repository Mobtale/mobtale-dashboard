import type { DashboardRole } from "../api/types/dashboard-role";

const allowedPrefixes: Record<DashboardRole, string[]> = {
  super_admin: ["/admin", "/brand", "/publisher"],
  brand: ["/brand"],
  publisher: ["/publisher"],
};

export function canViewPath(role: DashboardRole, path: string): boolean {
  return allowedPrefixes[role].some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}
