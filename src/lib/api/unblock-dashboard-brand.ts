import { backendDelete } from "./backend-delete";
import type { PublisherBlockedBrands } from "./types/publisher-blocked-brands";

export function unblockDashboardBrand(token: string, brandId: string): Promise<PublisherBlockedBrands> {
  return backendDelete<PublisherBlockedBrands>(`/v1/dashboard/blocked-brands/${encodeURIComponent(brandId)}`, token);
}
