import { ConfigurationTabs } from "@/components/configuration-tabs";
import { PageHead } from "@/components/page-head";
import { SetOwnWebhookEndpointForm } from "@/components/set-own-webhook-endpoint-form";
import { WebhookEndpointsTable } from "@/components/webhook-endpoints-table";
import { ApiError } from "@/lib/api/api-error";
import { isRouteMissing } from "@/lib/api/is-route-missing";
import { listDashboardWebhookEndpoints } from "@/lib/api/list-dashboard-webhook-endpoints";
import type { WebhookEndpointList } from "@/lib/api/types/webhook-endpoint-list";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";

export default async function WebhooksPage() {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/publisher/webhooks");
  const endpoints = await listDashboardWebhookEndpoints(token).catch((error: unknown): WebhookEndpointList | null => {
    if (error instanceof ApiError && isRouteMissing(error)) return null;
    throw error;
  });

  return (
    <>
      <PageHead title="Configuration" description="Your applications, placements and advertising preferences." />
      <ConfigurationTabs active="webhooks" />
      {endpoints === null ? (
        <p className="label">Webhooks aren't switched on for Mobtale yet. Mobtale's team can turn them on.</p>
      ) : (
        <>
          <WebhookEndpointsTable endpoints={endpoints.items} />
          <div className="forms">
            <SetOwnWebhookEndpointForm />
          </div>
        </>
      )}
    </>
  );
}
