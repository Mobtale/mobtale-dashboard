import { notFound } from "next/navigation";
import { ActionNoticeBanner } from "@/components/action-notice-banner";
import { ApiCredentialsTable } from "@/components/api-credentials-table";
import { CreatePlacementForm } from "@/components/create-placement-form";
import { IssueApiCredentialForm } from "@/components/issue-api-credential-form";
import type { ActionSearchParams } from "@/lib/actions/action-search-params";
import { readActionNotice } from "@/lib/actions/read-action-notice";
import { ApiError } from "@/lib/api/api-error";
import { listApiCredentials } from "@/lib/api/list-api-credentials";
import { listAppPlacements } from "@/lib/api/list-app-placements";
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
  const credentials = await listApiCredentials(token, appId);

  return (
    <>
      <h1>
        App <code>{appId}</code>
      </h1>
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
      <ApiCredentialsTable appId={appId} credentials={credentials.items} />
      <div className="forms">
        <CreatePlacementForm appId={appId} />
        <IssueApiCredentialForm appId={appId} />
      </div>
    </>
  );
}
