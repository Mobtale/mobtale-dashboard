import { unblockBrandFromForm } from "@/app/(dashboard)/admin/actions/unblock-brand-from-form";
import type { AdminBrand } from "@/lib/api/types/admin-brand";
import { brandNameForId } from "@/lib/tenants/brand-name-for-id";

export function BlockedBrandsTable({
  publisherId,
  blockedBrandIds,
  brands,
}: {
  publisherId: string;
  blockedBrandIds: string[];
  brands: AdminBrand[];
}) {
  if (blockedBrandIds.length === 0) return <p className="label">No brands are blocked.</p>;
  return (
    <table>
      <thead>
        <tr>
          <th>Brand</th>
          <th />
        </tr>
      </thead>
      <tbody>
        {blockedBrandIds.map((brandId) => (
          <tr key={brandId}>
            <td>{brandNameForId(brands, brandId)}</td>
            <td>
              <form action={unblockBrandFromForm}>
                <input type="hidden" name="publisherId" value={publisherId} />
                <input type="hidden" name="brandId" value={brandId} />
                <button type="submit">Unblock</button>
              </form>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
