import Link from "next/link";
import { listAdminCampaigns } from "@/lib/api/list-admin-campaigns";
import { listAllBrands } from "@/lib/api/list-all-brands";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { campaignStatusLabel } from "@/lib/campaigns/campaign-status-label";
import { formatPaise } from "@/lib/format/format-paise";
import { nameOrId } from "@/lib/format/name-or-id";

export default async function AdminCampaignsPage({ searchParams }: { searchParams: Promise<{ cursor?: string }> }) {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin/campaigns");
  const { cursor } = await searchParams;
  const [page, brands] = await Promise.all([listAdminCampaigns(token, cursor), listAllBrands(token)]);
  const brandNames = new Map(brands.map((brand) => [brand.brandId, brand.name]));

  return (
    <>
      <h1>Campaigns</h1>
      <p>
        <Link href="/admin/campaigns/new">New campaign</Link>
      </p>
      {page.items.length === 0 ? (
        <p className="label">No campaigns yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Brand</th>
              <th>Status</th>
              <th>Serving now</th>
              <th>Price per view</th>
              <th>Budget left</th>
              <th>Spent today</th>
            </tr>
          </thead>
          <tbody>
            {page.items.map((campaign) => (
              <tr key={campaign.campaignId}>
                <td>
                  <Link href={`/admin/campaigns/${encodeURIComponent(campaign.campaignId)}`}>{campaign.name}</Link>
                </td>
                <td title={campaign.brandId}>{nameOrId(brandNames.get(campaign.brandId), campaign.brandId)}</td>
                <td>{campaignStatusLabel(campaign)}</td>
                <td>{campaign.servingNow ? "Yes" : "No"}</td>
                <td>{formatPaise(campaign.pricePaise)}</td>
                <td>{formatPaise(campaign.budgetPaise)}</td>
                <td>{formatPaise(campaign.spentTodayPaise)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {page.nextCursor && (
        <p>
          <Link href={`/admin/campaigns?cursor=${encodeURIComponent(page.nextCursor)}`}>Next page</Link>
        </p>
      )}
    </>
  );
}
