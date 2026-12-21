import type { BrandCategory } from "@/lib/api/types/brand-category";
import { brandCategoryLabels } from "@/lib/tenants/brand-category-labels";

const categories = Object.keys(brandCategoryLabels) as BrandCategory[];

export function BrandCategorySelect({ id, defaultValue }: { id: string; defaultValue: BrandCategory }) {
  return (
    <select id={id} name="category" defaultValue={defaultValue} required>
      {categories.map((category) => (
        <option key={category} value={category}>
          {brandCategoryLabels[category]}
        </option>
      ))}
    </select>
  );
}
