export function blockableBrands<Brand extends { brandId: string }>(
  brands: Brand[],
  blockedBrandIds: string[],
): Brand[] {
  return brands.filter((brand) => !blockedBrandIds.includes(brand.brandId));
}
