import { redirect } from "next/navigation";
import type { DashboardRole } from "@/lib/api/types/dashboard-role";
import { canViewPath } from "@/lib/roles/can-view-path";
import { homePathForRole } from "@/lib/roles/home-path-for-role";

export function requirePathAccess(role: DashboardRole, path: string): void {
  if (!canViewPath(role, path)) redirect(homePathForRole(role));
}
