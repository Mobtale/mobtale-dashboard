import type { DashboardRole } from "../api/types/dashboard-role";

// Publisher pages read the signed-in user's own publisher, which a Super Admin
// doesn't have, so a Super Admin sees publishers through /admin instead.
const allowedPrefixes: Record<DashboardRole, string[]> = {
  super_admin: ["/admin", "/brand"],
  brand: ["/brand"],
  publisher: ["/publisher"],
};

export function canViewPath(role: DashboardRole, path: string): boolean {
  return allowedPrefixes[role].some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}
