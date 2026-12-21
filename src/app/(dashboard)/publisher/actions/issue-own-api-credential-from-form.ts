"use server";

import { revalidatePath } from "next/cache";
import { noticeForApiError } from "@/lib/actions/notice-for-api-error";
import { noticeForErrorCode } from "@/lib/actions/notice-for-error-code";
import type { SecretOnceState } from "@/lib/actions/secret-once-state";
import { ApiError } from "@/lib/api/api-error";
import { issueDashboardApiCredential } from "@/lib/api/issue-dashboard-api-credential";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { isEnvironment } from "@/lib/tenants/is-environment";
import { isTenantId } from "@/lib/tenants/is-tenant-id";

// Returns the secret to the page that asked, once; it is never logged or put in a URL.
export async function issueOwnApiCredentialFromForm(
  _previous: SecretOnceState,
  formData: FormData,
): Promise<SecretOnceState> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/publisher/apps");
  const appId = formData.get("appId");
  if (!isTenantId(appId)) return { status: "failed", notice: noticeForErrorCode("INVALID_REQUEST") };
  const environment = formData.get("environment");
  if (!isEnvironment(environment)) return { status: "failed", notice: noticeForErrorCode("INVALID_ENVIRONMENT") };
  try {
    const issued = await issueDashboardApiCredential(token, appId, { environment });
    revalidatePath(`/publisher/apps/${appId}`);
    return { status: "shown", secret: issued.secret, summary: `New ${issued.environment} API key` };
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return { status: "failed", notice: noticeForApiError(error) };
  }
}
