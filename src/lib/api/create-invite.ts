import { backendPost } from "./backend-post";
import type { CreateInviteRequest } from "./types/create-invite-request";
import type { IssuedInvite } from "./types/issued-invite";

export function createInvite(token: string, request: CreateInviteRequest): Promise<IssuedInvite> {
  return backendPost<IssuedInvite>("/v1/admin/invites", token, request);
}
