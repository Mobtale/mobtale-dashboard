import Link from "next/link";
import { notFound } from "next/navigation";
import { ActionNoticeBanner } from "@/components/action-notice-banner";
import { createPlacementFromForm } from "@/app/(dashboard)/admin/actions/create-placement-from-form";
import { issueApiCredentialFromForm } from "@/app/(dashboard)/admin/actions/issue-api-credential-from-form";
import { revokeApiCredentialFromForm } from "@/app/(dashboard)/admin/actions/revoke-api-credential-from-form";
import { ApiCredentialsTable } from "@/components/api-credentials-table";
import { CreatePlacementForm } from "@/components/create-placement-form";
import { IssueApiCredentialForm } from "@/components/issue-api-credential-form";
import type { ActionSearchParams } from "@/lib/actions/action-search-params";
import { readActionNotice } from "@/lib/actions/read-action-notice";
import { ApiError } from "@/lib/api/api-error";
import { getApp } from "@/lib/api/get-app";
import { getPublisher } from "@/lib/api/get-publisher";
import { listApiCredentials } from "@/lib/api/list-api-credentials";
import { listAppPlacements } from "@/lib/api/list-app-placements";
import { nameOrNothing } from "@/lib/api/name-or-nothing";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { formatDateTime } from "@/lib/format/format-date-time";
import { gigTypeLabels } from "@/lib/tenants/gig-type-labels";
import { isTenantId } from "@/lib/tenants/is-tenant-id";

export default async function AdminAppPage({
  params,
  searchParams,
}: {
  params: Promise<{ appId: string }>;
  searchParams: Promise<ActionSearchParams>;
}) {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin/apps");
  const { appId } = await params;
  if (!isTenantId(appId)) notFound();
  const placements = await listAppPlacements(token, appId).catch((error: unknown) => {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  });
  const [credentials, app] = await Promise.all([
    listApiCredentials(token, appId),
    getApp(token, appId).catch((error: unknown) => {
      if (error instanceof ApiError && error.status === 404) return undefined;
      throw error;
    }),
  ]);
  const publisherName = app ? await nameOrNothing(getPublisher(token, app.publisherId)) : undefined;

  return (
    <>
      <h1>{app?.name ?? "App"}</h1>
      <p className="label">
        App <code>{appId}</code>
        {app ? (
          <>
            {" · "}
            <Link href={`/admin/publishers/${encodeURIComponent(app.publisherId)}`}>
              {publisherName ?? app.publisherId}
            </Link>
          </>
        ) : null}
      </p>
      <ActionNoticeBanner notice={readActionNotice(await searchParams)} />
      <h2>Placements</h2>
      {placements.items.length === 0 ? (
        <p className="label">No placements yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Gig types</th>
              <th>Id</th>
              <th>Added</th>
            </tr>
          </thead>
          <tbody>
            {placements.items.map((placement) => (
              <tr key={placement.placementId}>
                <td>{placement.name}</td>
                <td>{placement.gigTypes.map((gigType) => gigTypeLabels[gigType]).join(", ")}</td>
                <td>
                  <code>{placement.placementId}</code>
                </td>
                <td>{formatDateTime(placement.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <h2>API keys</h2>
      <ApiCredentialsTable appId={appId} credentials={credentials.items} revokeAction={revokeApiCredentialFromForm} />
      <div className="forms">
        <CreatePlacementForm action={createPlacementFromForm} appId={appId} />
        <IssueApiCredentialForm action={issueApiCredentialFromForm} appId={appId} />
      </div>
    </>
  );
}
