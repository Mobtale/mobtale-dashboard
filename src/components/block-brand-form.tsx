import { blockBrandFromForm } from "@/app/(dashboard)/admin/actions/block-brand-from-form";
import type { AdminBrand } from "@/lib/api/types/admin-brand";
import { ConfirmField } from "./confirm-field";

export function BlockBrandForm({ publisherId, brands }: { publisherId: string; brands: AdminBrand[] }) {
  if (brands.length === 0) return null;
  return (
    <form action={blockBrandFromForm} className="card form">
      <h2>Block a brand</h2>
      <p className="label">Its gigs stop showing in every app of this publisher.</p>
      <input type="hidden" name="publisherId" value={publisherId} />
      <label htmlFor="brandId">Brand</label>
      <select id="brandId" name="brandId" required>
        {brands.map((brand) => (
          <option key={brand.brandId} value={brand.brandId}>
            {brand.name}
          </option>
        ))}
      </select>
      <ConfirmField text="I want to stop this brand's gigs in this publisher's apps." />
      <button type="submit" className="danger-button">
        Block brand
      </button>
    </form>
  );
}
