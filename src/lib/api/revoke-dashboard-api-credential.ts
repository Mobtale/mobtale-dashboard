import { backendPost } from "./backend-post";
import type { ApiCredential } from "./types/api-credential";

export function revokeDashboardApiCredential(token: string, credentialId: string): Promise<ApiCredential> {
  return backendPost<ApiCredential>(`/v1/dashboard/api-credentials/${encodeURIComponent(credentialId)}/revoke`, token);
}
