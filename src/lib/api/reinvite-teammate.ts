import { backendPost } from "./backend-post";
import type { IssuedInvite } from "./types/issued-invite";

export function reinviteTeammate(token: string, userId: string): Promise<IssuedInvite> {
  return backendPost<IssuedInvite>(`/v1/dashboard/team/${encodeURIComponent(userId)}/invite`, token);
}
