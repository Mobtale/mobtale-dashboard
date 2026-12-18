import { backendPut } from "./backend-put";
import type { Environment } from "./types/environment";
import type { IssuedWebhookEndpoint } from "./types/issued-webhook-endpoint";
import type { SetPartnerWebhookEndpointRequest } from "./types/set-partner-webhook-endpoint-request";

export function setDashboardWebhookEndpoint(
  token: string,
  environment: Environment,
  request: SetPartnerWebhookEndpointRequest,
): Promise<IssuedWebhookEndpoint> {
  return backendPut<IssuedWebhookEndpoint>(
    `/v1/dashboard/webhook-endpoints/${encodeURIComponent(environment)}`,
    token,
    request,
  );
}
