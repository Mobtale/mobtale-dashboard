import type { AdminBrand } from "./types/admin-brand";
import { listBrands } from "./list-brands";

// Follows nextAfter to the last page; the pilot has few brands.
export async function listAllBrands(token: string): Promise<AdminBrand[]> {
  const brands: AdminBrand[] = [];
  let after: string | undefined;
  do {
    const page = await listBrands(token, after);
    brands.push(...page.items);
    after = page.nextAfter;
  } while (after);
  return brands;
}
