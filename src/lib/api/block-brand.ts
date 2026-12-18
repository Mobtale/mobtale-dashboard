import { backendPut } from "./backend-put";
import type { BlockedBrands } from "./types/blocked-brands";

export function blockBrand(token: string, publisherId: string, brandId: string): Promise<BlockedBrands> {
  return backendPut<BlockedBrands>(
    `/v1/admin/publishers/${encodeURIComponent(publisherId)}/blocked-brands/${encodeURIComponent(brandId)}`,
    token,
  );
}
