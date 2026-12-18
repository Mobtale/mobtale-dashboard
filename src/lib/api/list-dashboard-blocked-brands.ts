import { backendGet } from "./backend-get";
import type { PublisherBlockedBrands } from "./types/publisher-blocked-brands";

export function listDashboardBlockedBrands(token: string): Promise<PublisherBlockedBrands> {
  return backendGet<PublisherBlockedBrands>("/v1/dashboard/blocked-brands", token);
}
