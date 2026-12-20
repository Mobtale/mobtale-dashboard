import { blockOwnBrandFromForm } from "@/app/(dashboard)/publisher/actions/block-own-brand-from-form";
import type { BrandChoice } from "@/lib/api/types/brand-choice";
import { ConfirmField } from "./confirm-field";

export function BlockOwnBrandForm({ brands }: { brands: BrandChoice[] }) {
  if (brands.length === 0) return null;
  return (
    <form action={blockOwnBrandFromForm} className="card form">
      <h2>Block a brand</h2>
      <p className="label">Its gigs stop showing in all of your apps from the next request on.</p>
      <label htmlFor="brandId">Brand</label>
      <select id="brandId" name="brandId" required>
        {brands.map((brand) => (
          <option key={brand.brandId} value={brand.brandId}>
            {brand.name}
          </option>
        ))}
      </select>
      <ConfirmField text="I want to stop this brand's gigs in my apps." />
      <button type="submit" className="danger-button">
        Block brand
      </button>
    </form>
  );
}
