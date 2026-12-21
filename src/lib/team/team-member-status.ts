import type { DashboardUser } from "../api/types/dashboard-user";

export function teamMemberStatus(user: DashboardUser): { text: string; tone: "good" | "warn" | "neutral" } {
  if (user.disabledAt) return { text: "Disabled", tone: "neutral" };
  if (user.invited) return { text: "Invited", tone: "warn" };
  return { text: "Active", tone: "good" };
}
