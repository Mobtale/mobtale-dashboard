import type { AdminBrand } from "../api/types/admin-brand";

export function blockableBrands(brands: AdminBrand[], blockedBrandIds: string[]): AdminBrand[] {
  return brands.filter((brand) => !blockedBrandIds.includes(brand.brandId));
}
