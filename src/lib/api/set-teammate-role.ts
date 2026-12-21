import { backendPut } from "./backend-put";
import type { DashboardUser } from "./types/dashboard-user";
import type { TeamRole } from "./types/team-role";

export function setTeammateRole(token: string, userId: string, teamRole: TeamRole): Promise<DashboardUser> {
  return backendPut<DashboardUser>(`/v1/dashboard/team/${encodeURIComponent(userId)}/role`, token, { teamRole });
}
