import type { BrandCategory } from "../api/types/brand-category";
import { brandCategoryLabels } from "./brand-category-labels";

export function isBrandCategory(value: unknown): value is BrandCategory {
  return typeof value === "string" && Object.hasOwn(brandCategoryLabels, value);
}
