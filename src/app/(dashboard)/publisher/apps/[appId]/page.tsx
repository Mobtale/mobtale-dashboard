import Link from "next/link";
import { notFound } from "next/navigation";
import { createOwnPlacementFromForm } from "@/app/(dashboard)/publisher/actions/create-own-placement-from-form";
import { issueOwnApiCredentialFromForm } from "@/app/(dashboard)/publisher/actions/issue-own-api-credential-from-form";
import { revokeOwnApiCredentialFromForm } from "@/app/(dashboard)/publisher/actions/revoke-own-api-credential-from-form";
import { ActionNoticeBanner } from "@/components/action-notice-banner";
import { ApiCredentialsTable } from "@/components/api-credentials-table";
import { CreatePlacementForm } from "@/components/create-placement-form";
import { IssueApiCredentialForm } from "@/components/issue-api-credential-form";
import { OwnPlacementsTable } from "@/components/own-placements-table";
import { PageHead } from "@/components/page-head";
import type { ActionSearchParams } from "@/lib/actions/action-search-params";
import { readActionNotice } from "@/lib/actions/read-action-notice";
import { listDashboardApiCredentials } from "@/lib/api/list-dashboard-api-credentials";
import { listDashboardApps } from "@/lib/api/list-dashboard-apps";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { labelOf } from "@/lib/publisher/label-of";
import { isTenantId } from "@/lib/tenants/is-tenant-id";

export default async function PublisherAppPage({
  params,
  searchParams,
}: {
  params: Promise<{ appId: string }>;
  searchParams: Promise<ActionSearchParams>;
}) {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/publisher/apps");
  const { appId } = await params;
  if (!isTenantId(appId)) notFound();
  const apps = await listDashboardApps(token);
  const app = apps.items.find((item) => item.appId === appId);
  if (!app) notFound();
  const credentials = await listDashboardApiCredentials(token, appId);

  return (
    <>
      <PageHead
        title={app.name}
        description={`${labelOf(app.platform)} app. Its placements, and the API keys your server uses to start SDK sessions.`}
        actions={<Link href="/publisher/apps">All applications</Link>}
      />
      <ActionNoticeBanner notice={readActionNotice(await searchParams)} />
      <h2>Placements</h2>
      <p className="label">A paused placement gets no gigs from the next ad request on, until you resume it.</p>
      <OwnPlacementsTable placements={app.placements} />
      <h2>API keys</h2>
      <ApiCredentialsTable
        appId={appId}
        credentials={credentials.items}
        revokeAction={revokeOwnApiCredentialFromForm}
      />
      <div className="forms">
        <CreatePlacementForm action={createOwnPlacementFromForm} appId={appId} />
        <IssueApiCredentialForm action={issueOwnApiCredentialFromForm} appId={appId} />
      </div>
    </>
  );
}
