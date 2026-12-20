import type { BrandChoice } from "./types/brand-choice";
import { listDashboardBrands } from "./list-dashboard-brands";

// Follows nextAfter to the last page; the pilot has few brands.
export async function listAllDashboardBrands(token: string): Promise<BrandChoice[]> {
  const brands: BrandChoice[] = [];
  let after: string | undefined;
  do {
    const page = await listDashboardBrands(token, after);
    brands.push(...page.items);
    after = page.nextAfter;
  } while (after);
  return brands;
}
