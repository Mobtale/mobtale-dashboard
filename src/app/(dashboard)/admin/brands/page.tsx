import Link from "next/link";
import { ActionNoticeBanner } from "@/components/action-notice-banner";
import { CreateBrandForm } from "@/components/create-brand-form";
import { SetBrandCategoryForm } from "@/components/set-brand-category-form";
import type { ActionSearchParams } from "@/lib/actions/action-search-params";
import { readActionNotice } from "@/lib/actions/read-action-notice";
import { listBrands } from "@/lib/api/list-brands";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { formatDateTime } from "@/lib/format/format-date-time";

export default async function AdminBrandsPage({
  searchParams,
}: {
  searchParams: Promise<ActionSearchParams & { after?: string }>;
}) {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin/brands");
  const params = await searchParams;
  const page = await listBrands(token, params.after);

  return (
    <>
      <h1>Brands</h1>
      <ActionNoticeBanner notice={readActionNotice(params)} />
      <CreateBrandForm />
      {page.items.length === 0 ? (
        <p className="label">No brands yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Advertising category</th>
              <th>Id</th>
              <th>Added</th>
            </tr>
          </thead>
          <tbody>
            {page.items.map((brand) => (
              <tr key={brand.brandId}>
                <td>{brand.name}</td>
                <td>
                  <SetBrandCategoryForm brand={brand} />
                </td>
                <td>
                  <code>{brand.brandId}</code>
                </td>
                <td>{formatDateTime(brand.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {page.nextAfter && (
        <p>
          <Link href={`/admin/brands?after=${encodeURIComponent(page.nextAfter)}`}>Next page</Link>
        </p>
      )}
    </>
  );
}
