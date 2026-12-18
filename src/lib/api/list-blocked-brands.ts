import { backendGet } from "./backend-get";
import type { BlockedBrands } from "./types/blocked-brands";

export function listBlockedBrands(token: string, publisherId: string): Promise<BlockedBrands> {
  return backendGet<BlockedBrands>(`/v1/admin/publishers/${encodeURIComponent(publisherId)}/blocked-brands`, token);
}
