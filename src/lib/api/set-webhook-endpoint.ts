import { backendPost } from "./backend-post";
import type { IssuedWebhookEndpoint } from "./types/issued-webhook-endpoint";
import type { SetWebhookEndpointRequest } from "./types/set-webhook-endpoint-request";

export function setWebhookEndpoint(
  token: string,
  publisherId: string,
  request: SetWebhookEndpointRequest,
): Promise<IssuedWebhookEndpoint> {
  return backendPost<IssuedWebhookEndpoint>(
    `/v1/admin/publishers/${encodeURIComponent(publisherId)}/webhook-endpoints`,
    token,
    request,
  );
}
