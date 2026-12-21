import Link from "next/link";
import { PageHead } from "@/components/page-head";
import { PublisherCampaignsTable } from "@/components/publisher-campaigns-table";
import { RangeLinks } from "@/components/range-links";
import { ReportNotice } from "@/components/report-notice";
import { TabLinks } from "@/components/tab-links";
import { getCampaignPerformance } from "@/lib/api/get-campaign-performance";
import { listPublisherCampaigns } from "@/lib/api/list-publisher-campaigns";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { getConfig } from "@/lib/config/get-config";
import { displayTimeZone } from "@/lib/format/display-time-zone";
import { readPayoutCursor } from "@/lib/payouts/read-payout-cursor";
import { funnelByCampaign } from "@/lib/publisher/funnel-by-campaign";
import { labelOf } from "@/lib/publisher/label-of";
import { readTab } from "@/lib/publisher/read-tab";
import { dateInZone } from "@/lib/reports/date-in-zone";
import { loadReport } from "@/lib/reports/load-report";
import { readReportFilter } from "@/lib/reports/read-report-filter";
import { reportQuery } from "@/lib/reports/report-query";
import type { ReportSearchParams } from "@/lib/reports/report-search-params";

const path = "/publisher/campaigns";
const phases = ["running", "upcoming", "paused", "ended"] as const;

export default async function PublisherCampaignsPage({
  searchParams,
}: {
  searchParams: Promise<ReportSearchParams & { phase?: string | string[]; cursor?: string | string[] }>;
}) {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, path);
  const params = await searchParams;
  const phase = readTab(params.phase, phases);
  const cursor = readPayoutCursor(params.cursor);
  const now = new Date();
  const filter = readReportFilter(params, now, displayTimeZone, getConfig().reportDefaultDays);
  const [campaigns, performance] = await Promise.all([
    loadReport(() => listPublisherCampaigns(token, { phase, cursor })),
    loadReport(() => getCampaignPerformance(token, filter)),
  ]);
  const query = reportQuery(filter);

  return (
    <>
      <PageHead
        title="Campaigns"
        description="Campaigns booked into your placements and how they do there."
        actions={
          <RangeLinks path={path} today={dateInZone(now, displayTimeZone)} filter={filter} keep={`&phase=${phase}`} />
        }
      />
      <TabLinks
        tabs={phases.map((p) => ({ label: labelOf(p), href: `${path}${query}&phase=${p}`, active: p === phase }))}
      />
      <p className="label">
        Impressions and completions from {filter.from} to {filter.to}. Brand budgets and Mobtale's margin are not shown.
      </p>
      <ReportNotice result={campaigns}>
        {(page) => (
          <>
            <PublisherCampaignsTable
              campaigns={page.items}
              funnels={"data" in performance ? funnelByCampaign(performance.data) : undefined}
            />
            <p className="pager">
              {cursor ? <Link href={`${path}${query}&phase=${phase}`}>Newest campaigns</Link> : null}
              {page.nextCursor ? (
                <Link href={`${path}${query}&phase=${phase}&cursor=${encodeURIComponent(page.nextCursor)}`}>
                  Older campaigns
                </Link>
              ) : null}
            </p>
          </>
        )}
      </ReportNotice>
    </>
  );
}
