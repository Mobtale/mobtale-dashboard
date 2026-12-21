import { backendDelete } from "./backend-delete";
import type { BlockedCategories } from "./types/blocked-categories";
import type { BrandCategory } from "./types/brand-category";

export function unblockDashboardCategory(token: string, category: BrandCategory): Promise<BlockedCategories> {
  return backendDelete<BlockedCategories>(`/v1/dashboard/blocked-categories/${encodeURIComponent(category)}`, token);
}
