import { backendPut } from "./backend-put";
import type { BlockedCategories } from "./types/blocked-categories";
import type { BrandCategory } from "./types/brand-category";

export function blockDashboardCategory(token: string, category: BrandCategory): Promise<BlockedCategories> {
  return backendPut<BlockedCategories>(`/v1/dashboard/blocked-categories/${encodeURIComponent(category)}`, token);
}
