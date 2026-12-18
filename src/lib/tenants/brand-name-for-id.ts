import type { AdminBrand } from "../api/types/admin-brand";

// Falls back to the id when the brand is not in the list.
export function brandNameForId(brands: AdminBrand[], brandId: string): string {
  return brands.find((brand) => brand.brandId === brandId)?.name ?? brandId;
}
