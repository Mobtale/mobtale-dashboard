import { backendGet } from "./backend-get";
import type { WebhookEndpointList } from "./types/webhook-endpoint-list";

export function listDashboardWebhookEndpoints(token: string): Promise<WebhookEndpointList> {
  return backendGet<WebhookEndpointList>("/v1/dashboard/webhook-endpoints", token);
}
