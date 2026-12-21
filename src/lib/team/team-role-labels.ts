import type { TeamRole } from "../api/types/team-role";

export const teamRoleLabels: Record<TeamRole, string> = {
  owner: "Owner",
  editor: "Editor",
  viewer: "Viewer",
};

export const teamRoleHints: Record<TeamRole, string> = {
  owner: "Everything, and manages the team",
  editor: "Everything but the team",
  viewer: "Looks, changes nothing",
};
