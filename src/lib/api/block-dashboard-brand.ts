import { backendPut } from "./backend-put";
import type { PublisherBlockedBrands } from "./types/publisher-blocked-brands";

export function blockDashboardBrand(token: string, brandId: string): Promise<PublisherBlockedBrands> {
  return backendPut<PublisherBlockedBrands>(`/v1/dashboard/blocked-brands/${encodeURIComponent(brandId)}`, token);
}
