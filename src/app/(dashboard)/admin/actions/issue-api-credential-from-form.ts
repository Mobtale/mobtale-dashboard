"use server";

import { revalidatePath } from "next/cache";
import { ApiError } from "@/lib/api/api-error";
import { issueApiCredential } from "@/lib/api/issue-api-credential";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { failedIssueKeyState } from "@/lib/tenants/failed-issue-key-state";
import { isEnvironment } from "@/lib/tenants/is-environment";
import type { IssueKeyState } from "@/lib/tenants/issue-key-state";
import { isTenantId } from "@/lib/tenants/is-tenant-id";

// Returns the secret to the page that asked, once; it is never logged or put in a URL.
export async function issueApiCredentialFromForm(_previous: IssueKeyState, formData: FormData): Promise<IssueKeyState> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin/apps");
  const appId = formData.get("appId");
  if (!isTenantId(appId)) return failedIssueKeyState("INVALID_REQUEST");
  const environment = formData.get("environment");
  if (!isEnvironment(environment)) return failedIssueKeyState("INVALID_ENVIRONMENT");
  try {
    const issued = await issueApiCredential(token, appId, { environment });
    revalidatePath(`/admin/apps/${appId}`);
    return {
      status: "issued",
      secret: issued.secret,
      secretPrefix: issued.secretPrefix,
      environment: issued.environment,
    };
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return failedIssueKeyState(error.code, error.requestId);
  }
}
