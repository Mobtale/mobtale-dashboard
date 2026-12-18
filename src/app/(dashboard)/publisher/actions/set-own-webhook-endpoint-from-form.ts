"use server";

import { isConfirmed } from "@/lib/actions/is-confirmed";
import { noticeForApiError } from "@/lib/actions/notice-for-api-error";
import { noticeForErrorCode } from "@/lib/actions/notice-for-error-code";
import type { SecretOnceState } from "@/lib/actions/secret-once-state";
import { ApiError } from "@/lib/api/api-error";
import { isRouteMissing } from "@/lib/api/is-route-missing";
import { setDashboardWebhookEndpoint } from "@/lib/api/set-dashboard-webhook-endpoint";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { isHttpsUrl } from "@/lib/campaigns/is-https-url";
import { isEnvironment } from "@/lib/tenants/is-environment";

// Returns the signing secret to the page that asked, once; it is never logged or put in a URL.
export async function setOwnWebhookEndpointFromForm(
  _previous: SecretOnceState,
  formData: FormData,
): Promise<SecretOnceState> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/publisher/webhooks");
  const environment = formData.get("environment");
  if (!isEnvironment(environment)) return { status: "failed", notice: noticeForErrorCode("INVALID_ENVIRONMENT") };
  const url = String(formData.get("url") ?? "").trim();
  if (!isHttpsUrl(url)) return { status: "failed", notice: noticeForErrorCode("INVALID_URL") };
  if (!isConfirmed(formData)) return { status: "failed", notice: noticeForErrorCode("NOT_CONFIRMED") };
  try {
    const endpoint = await setDashboardWebhookEndpoint(token, environment, { url });
    return {
      status: "shown",
      secret: endpoint.signingSecret,
      summary: `Signing secret for your ${endpoint.environment} webhook endpoint ${endpoint.url}`,
    };
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    if (isRouteMissing(error)) return { status: "failed", notice: noticeForErrorCode("WEBHOOKS_NOT_ON") };
    return { status: "failed", notice: noticeForApiError(error) };
  }
}
