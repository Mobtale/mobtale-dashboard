import { backendGet } from "./backend-get";
import type { IntegrationStatusList } from "./types/integration-status-list";

export function getIntegrationStatus(token: string): Promise<IntegrationStatusList> {
  return backendGet<IntegrationStatusList>("/v1/dashboard/integration", token);
}
