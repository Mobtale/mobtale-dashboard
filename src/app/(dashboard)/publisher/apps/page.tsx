import { createOwnAppFromForm } from "@/app/(dashboard)/publisher/actions/create-own-app-from-form";
import { ActionNoticeBanner } from "@/components/action-notice-banner";
import { ConfigurationTabs } from "@/components/configuration-tabs";
import { CreateAppForm } from "@/components/create-app-form";
import { PageHead } from "@/components/page-head";
import { PublisherAppsTable } from "@/components/publisher-apps-table";
import { PublisherPlacementsTable } from "@/components/publisher-placements-table";
import { RangeLinks } from "@/components/range-links";
import { ReportNotice } from "@/components/report-notice";
import { getDeliveryReport } from "@/lib/api/get-delivery-report";
import { getEarningsReport } from "@/lib/api/get-earnings-report";
import { getIntegrationStatus } from "@/lib/api/get-integration-status";
import { readActionNotice } from "@/lib/actions/read-action-notice";
import type { ActionSearchParams } from "@/lib/actions/action-search-params";
import { listDashboardApps } from "@/lib/api/list-dashboard-apps";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { getConfig } from "@/lib/config/get-config";
import { displayTimeZone } from "@/lib/format/display-time-zone";
import { placementStatsById } from "@/lib/publisher/placement-stats-by-id";
import { readTab } from "@/lib/publisher/read-tab";
import { dateInZone } from "@/lib/reports/date-in-zone";
import { loadReport } from "@/lib/reports/load-report";
import { readReportFilter } from "@/lib/reports/read-report-filter";
import type { ReportSearchParams } from "@/lib/reports/report-search-params";

const path = "/publisher/apps";

export default async function PublisherAppsPage({
  searchParams,
}: {
  searchParams: Promise<ReportSearchParams & ActionSearchParams & { tab?: string | string[] | undefined }>;
}) {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, path);
  const params = await searchParams;
  const tab = readTab(params.tab, ["applications", "placements"] as const);
  const now = new Date();
  const filter = readReportFilter(params, now, displayTimeZone, getConfig().reportDefaultDays);
  const apps = await loadReport(() => listDashboardApps(token));
  const notice = readActionNotice(params);

  if (tab === "applications") {
    const integration = await loadReport(() => getIntegrationStatus(token));
    return (
      <>
        <PageHead title="Configuration" description="Your applications, placements and advertising preferences." />
        <ConfigurationTabs active="applications" />
        <ActionNoticeBanner notice={notice} />
        <ReportNotice result={apps}>
          {(list) => (
            <PublisherAppsTable apps={list.items} integration={"data" in integration ? integration.data : undefined} />
          )}
        </ReportNotice>
        <p className="label">Open an application to add its placements and API keys.</p>
        <div className="forms">
          <CreateAppForm action={createOwnAppFromForm} />
        </div>
      </>
    );
  }

  const [delivery, earnings] = await Promise.all([
    loadReport(() => getDeliveryReport(token, filter)),
    loadReport(() => getEarningsReport(token, filter)),
  ]);
  return (
    <>
      <PageHead
        title="Configuration"
        description="Your applications, placements and advertising preferences."
        actions={
          <RangeLinks path={path} today={dateInZone(now, displayTimeZone)} filter={filter} keep="&tab=placements" />
        }
      />
      <ConfigurationTabs active="placements" />
      <ActionNoticeBanner notice={notice} />
      <p className="label">
        Numbers from {filter.from} to {filter.to}.
      </p>
      <ReportNotice result={apps}>
        {(list) => (
          <PublisherPlacementsTable
            apps={list.items}
            stats={placementStatsById(
              "data" in delivery ? delivery.data : undefined,
              "data" in earnings ? earnings.data : undefined,
            )}
          />
        )}
      </ReportNotice>
      {"notice" in delivery ? <ReportNotice result={delivery}>{() => null}</ReportNotice> : null}
    </>
  );
}
