import { ActionNoticeBanner } from "@/components/action-notice-banner";
import { CategoryControlsTable } from "@/components/category-controls-table";
import { ConfigurationTabs } from "@/components/configuration-tabs";
import { PageHead } from "@/components/page-head";
import type { ActionSearchParams } from "@/lib/actions/action-search-params";
import { readActionNotice } from "@/lib/actions/read-action-notice";
import { listDashboardBlockedCategories } from "@/lib/api/list-dashboard-blocked-categories";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";

export default async function BlockedCategoriesPage({ searchParams }: { searchParams: Promise<ActionSearchParams> }) {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/publisher/blocked-categories");
  const blocked = await listDashboardBlockedCategories(token);
  return (
    <>
      <PageHead title="Configuration" description="Your applications, placements and advertising preferences." />
      <ConfigurationTabs active="categories" />
      <ActionNoticeBanner notice={readActionNotice(await searchParams)} />
      <p className="label">
        Gigs from every brand in a blocked category stay out of your apps from the next ad request on, including brands
        that join the category later.
      </p>
      <CategoryControlsTable blocked={blocked} />
    </>
  );
}
