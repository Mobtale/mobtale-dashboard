import { backendDelete } from "./backend-delete";
import type { BlockedBrands } from "./types/blocked-brands";

export function unblockBrand(token: string, publisherId: string, brandId: string): Promise<BlockedBrands> {
  return backendDelete<BlockedBrands>(
    `/v1/admin/publishers/${encodeURIComponent(publisherId)}/blocked-brands/${encodeURIComponent(brandId)}`,
    token,
  );
}
