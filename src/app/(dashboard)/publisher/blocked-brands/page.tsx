import { ActionNoticeBanner } from "@/components/action-notice-banner";
import { BlockOwnBrandForm } from "@/components/block-own-brand-form";
import { OwnBlockedBrandsTable } from "@/components/own-blocked-brands-table";
import type { ActionSearchParams } from "@/lib/actions/action-search-params";
import { readActionNotice } from "@/lib/actions/read-action-notice";
import { listAllDashboardBrands } from "@/lib/api/list-all-dashboard-brands";
import { listDashboardBlockedBrands } from "@/lib/api/list-dashboard-blocked-brands";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { blockableBrands } from "@/lib/tenants/blockable-brands";

export default async function BlockedBrandsPage({ searchParams }: { searchParams: Promise<ActionSearchParams> }) {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/publisher/blocked-brands");
  const [blocked, brands] = await Promise.all([listDashboardBlockedBrands(token), listAllDashboardBrands(token)]);
  const blockedIds = blocked.items.map((brand) => brand.brandId);

  return (
    <>
      <h1>Blocked brands</h1>
      <ActionNoticeBanner notice={readActionNotice(await searchParams)} />
      <p className="label">Gigs from these brands never show in your apps, such as a competitor's.</p>
      <OwnBlockedBrandsTable brands={blocked.items} />
      <div className="forms">
        <BlockOwnBrandForm brands={blockableBrands(brands, blockedIds)} />
      </div>
    </>
  );
}
