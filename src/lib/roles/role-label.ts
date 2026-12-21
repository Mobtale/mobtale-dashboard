import type { DashboardRole } from "../api/types/dashboard-role";

const labels: Record<DashboardRole, string> = {
  super_admin: "Mobtale operations",
  brand: "Brand account",
  publisher: "Publisher account",
};

export function roleLabel(role: DashboardRole): string {
  return labels[role];
}
