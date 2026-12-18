import { unblockOwnBrandFromForm } from "@/app/(dashboard)/publisher/actions/unblock-own-brand-from-form";
import type { PublisherBlockedBrand } from "@/lib/api/types/publisher-blocked-brand";
import { formatDateTime } from "@/lib/format/format-date-time";

export function OwnBlockedBrandsTable({ brands }: { brands: PublisherBlockedBrand[] }) {
  if (brands.length === 0) return <p className="label">You aren't blocking any brands.</p>;
  return (
    <table>
      <thead>
        <tr>
          <th>Brand</th>
          <th>Blocked</th>
          <th />
        </tr>
      </thead>
      <tbody>
        {brands.map((brand) => (
          <tr key={brand.brandId}>
            <td>{brand.name}</td>
            <td>{formatDateTime(brand.blockedAt)}</td>
            <td>
              <form action={unblockOwnBrandFromForm}>
                <input type="hidden" name="brandId" value={brand.brandId} />
                <button type="submit">Unblock</button>
              </form>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
