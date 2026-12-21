import { backendPost } from "./backend-post";
import type { IssueApiCredentialRequest } from "./types/issue-api-credential-request";
import type { IssuedApiCredential } from "./types/issued-api-credential";

export function issueDashboardApiCredential(
  token: string,
  appId: string,
  request: IssueApiCredentialRequest,
): Promise<IssuedApiCredential> {
  return backendPost<IssuedApiCredential>(
    `/v1/dashboard/apps/${encodeURIComponent(appId)}/api-credentials`,
    token,
    request,
  );
}
