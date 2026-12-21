import { backendPut } from "./backend-put";
import type { AdminBrand } from "./types/admin-brand";
import type { BrandCategory } from "./types/brand-category";

export function setBrandCategory(token: string, brandId: string, category: BrandCategory): Promise<AdminBrand> {
  return backendPut<AdminBrand>(`/v1/admin/brands/${encodeURIComponent(brandId)}/category`, token, { category });
}
