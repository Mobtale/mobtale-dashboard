import { backendGet } from "./backend-get";
import type { ApiCredentialList } from "./types/api-credential-list";

export function listDashboardApiCredentials(token: string, appId: string): Promise<ApiCredentialList> {
  return backendGet<ApiCredentialList>(`/v1/dashboard/apps/${encodeURIComponent(appId)}/api-credentials`, token);
}
