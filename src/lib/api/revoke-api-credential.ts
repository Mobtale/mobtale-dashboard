import { backendPost } from "./backend-post";
import type { ApiCredential } from "./types/api-credential";

export function revokeApiCredential(token: string, credentialId: string): Promise<ApiCredential> {
  return backendPost<ApiCredential>(`/v1/admin/api-credentials/${encodeURIComponent(credentialId)}/revoke`, token);
}
