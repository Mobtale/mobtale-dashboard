import { backendPost } from "./backend-post";
import type { IssuedApiCredential } from "./types/issued-api-credential";
import type { IssueApiCredentialRequest } from "./types/issue-api-credential-request";

export function issueApiCredential(
  token: string,
  appId: string,
  request: IssueApiCredentialRequest,
): Promise<IssuedApiCredential> {
  return backendPost<IssuedApiCredential>(
    `/v1/admin/apps/${encodeURIComponent(appId)}/api-credentials`,
    token,
    request,
  );
}
