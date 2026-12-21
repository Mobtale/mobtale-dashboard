import { createBrandFromForm } from "@/app/(dashboard)/admin/actions/create-brand-from-form";
import { tenantNameMaxLength } from "@/lib/tenants/tenant-name-max-length";
import { BrandCategorySelect } from "./brand-category-select";

export function CreateBrandForm() {
  return (
    <form action={createBrandFromForm} className="card form">
      <h2>Add a brand</h2>
      <label htmlFor="brandName">Name</label>
      <input id="brandName" name="name" required maxLength={tenantNameMaxLength} />
      <label htmlFor="brandCategory">Advertising category</label>
      <BrandCategorySelect id="brandCategory" defaultValue="other" />
      <button type="submit">Add brand</button>
    </form>
  );
}
