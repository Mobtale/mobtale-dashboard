import Link from "next/link";
import { notFound } from "next/navigation";
import { ActionNoticeBanner } from "@/components/action-notice-banner";
import { BlockBrandForm } from "@/components/block-brand-form";
import { BlockedBrandsTable } from "@/components/blocked-brands-table";
import { createAppFromForm } from "@/app/(dashboard)/admin/actions/create-app-from-form";
import { CreateAppForm } from "@/components/create-app-form";
import { SetWebhookEndpointForm } from "@/components/set-webhook-endpoint-form";
import type { ActionSearchParams } from "@/lib/actions/action-search-params";
import { readActionNotice } from "@/lib/actions/read-action-notice";
import { ApiError } from "@/lib/api/api-error";
import { getPublisher } from "@/lib/api/get-publisher";
import { listAllBrands } from "@/lib/api/list-all-brands";
import { listBlockedBrands } from "@/lib/api/list-blocked-brands";
import { listPublisherApps } from "@/lib/api/list-publisher-apps";
import { nameOrNothing } from "@/lib/api/name-or-nothing";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { formatDateTime } from "@/lib/format/format-date-time";
import { blockableBrands } from "@/lib/tenants/blockable-brands";
import { isTenantId } from "@/lib/tenants/is-tenant-id";

export default async function AdminPublisherPage({
  params,
  searchParams,
}: {
  params: Promise<{ publisherId: string }>;
  searchParams: Promise<ActionSearchParams>;
}) {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin/publishers");
  const { publisherId } = await params;
  if (!isTenantId(publisherId)) notFound();
  const apps = await listPublisherApps(token, publisherId).catch((error: unknown) => {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  });
  const [blocked, brands, publisherName] = await Promise.all([
    listBlockedBrands(token, publisherId),
    listAllBrands(token),
    nameOrNothing(getPublisher(token, publisherId)),
  ]);

  return (
    <>
      <h1>{publisherName ?? "Publisher"}</h1>
      <p className="label">
        Publisher <code>{publisherId}</code>
      </p>
      <ActionNoticeBanner notice={readActionNotice(await searchParams)} />
      <h2>Apps</h2>
      {apps.items.length === 0 ? (
        <p className="label">No apps yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Platform</th>
              <th>Id</th>
              <th>Added</th>
            </tr>
          </thead>
          <tbody>
            {apps.items.map((app) => (
              <tr key={app.appId}>
                <td>
                  <Link href={`/admin/apps/${encodeURIComponent(app.appId)}`}>{app.name}</Link>
                </td>
                <td>{app.platform}</td>
                <td>
                  <code>{app.appId}</code>
                </td>
                <td>{formatDateTime(app.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <h2>Blocked brands</h2>
      <BlockedBrandsTable publisherId={publisherId} blockedBrandIds={blocked.brandIds} brands={brands} />
      <div className="forms">
        <CreateAppForm action={createAppFromForm} publisherId={publisherId} />
        <BlockBrandForm publisherId={publisherId} brands={blockableBrands(brands, blocked.brandIds)} />
        <SetWebhookEndpointForm publisherId={publisherId} />
      </div>
    </>
  );
}
