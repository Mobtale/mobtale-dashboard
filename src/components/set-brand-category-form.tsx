import { setBrandCategoryFromForm } from "@/app/(dashboard)/admin/actions/set-brand-category-from-form";
import type { AdminBrand } from "@/lib/api/types/admin-brand";
import { BrandCategorySelect } from "./brand-category-select";

export function SetBrandCategoryForm({ brand }: { brand: AdminBrand }) {
  const id = `category-${brand.brandId}`;
  return (
    <form action={setBrandCategoryFromForm} className="actions">
      <input type="hidden" name="brandId" value={brand.brandId} />
      <label htmlFor={id} className="visually-hidden">
        Category for {brand.name}
      </label>
      <BrandCategorySelect id={id} defaultValue={brand.category} />
      <button type="submit">Save</button>
    </form>
  );
}
