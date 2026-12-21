import type { TeamRole } from "../api/types/team-role";
import { teamRoleLabels } from "./team-role-labels";

export function isTeamRole(value: unknown): value is TeamRole {
  return typeof value === "string" && Object.hasOwn(teamRoleLabels, value);
}
