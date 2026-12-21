import { backendPost } from "./backend-post";
import type { IssuedInvite } from "./types/issued-invite";
import type { TeamRole } from "./types/team-role";

export function inviteTeammate(token: string, name: string, email: string, teamRole: TeamRole): Promise<IssuedInvite> {
  return backendPost<IssuedInvite>("/v1/dashboard/team/invites", token, { name, email, teamRole });
}
