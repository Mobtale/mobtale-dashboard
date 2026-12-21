import Link from "next/link";
import { AnalyticsAudience } from "@/components/analytics-audience";
import { AnalyticsCommerce } from "@/components/analytics-commerce";
import { AnalyticsDelivery } from "@/components/analytics-delivery";
import { AnalyticsEngagement } from "@/components/analytics-engagement";
import { AnalyticsRevenue } from "@/components/analytics-revenue";
import { PageHead } from "@/components/page-head";
import { RangeLinks } from "@/components/range-links";
import { ReportNotice } from "@/components/report-notice";
import { TabLinks } from "@/components/tab-links";
import { getAudienceReport } from "@/lib/api/get-audience-report";
import { getCampaignPerformance } from "@/lib/api/get-campaign-performance";
import { getCommerceReport } from "@/lib/api/get-commerce-report";
import { getDeliveryReport } from "@/lib/api/get-delivery-report";
import { getEarningsReport } from "@/lib/api/get-earnings-report";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { getConfig } from "@/lib/config/get-config";
import { displayTimeZone } from "@/lib/format/display-time-zone";
import { labelOf } from "@/lib/publisher/label-of";
import { readTab } from "@/lib/publisher/read-tab";
import { dateInZone } from "@/lib/reports/date-in-zone";
import { loadReport } from "@/lib/reports/load-report";
import { readReportFilter } from "@/lib/reports/read-report-filter";
import { reportQuery } from "@/lib/reports/report-query";
import type { ReportSearchParams } from "@/lib/reports/report-search-params";

const path = "/publisher/analytics";
const tabs = ["delivery", "engagement", "audience", "revenue", "sales"] as const;

export default async function PublisherAnalyticsPage({
  searchParams,
}: {
  searchParams: Promise<ReportSearchParams & { tab?: string | string[] }>;
}) {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, path);
  const params = await searchParams;
  const tab = readTab(params.tab, tabs);
  const now = new Date();
  const filter = readReportFilter(params, now, displayTimeZone, getConfig().reportDefaultDays);
  const query = reportQuery(filter);

  return (
    <>
      <PageHead
        title="Analytics"
        description="Delivery, engagement, audience, earnings and sales with credits in your apps."
        actions={
          <RangeLinks path={path} today={dateInZone(now, displayTimeZone)} filter={filter} keep={`&tab=${tab}`} />
        }
      />
      <TabLinks tabs={tabs.map((t) => ({ label: labelOf(t), href: `${path}${query}&tab=${t}`, active: t === tab }))} />
      <p className="label">
        {filter.from} to {filter.to}
        {filter.environment ? `, ${filter.environment} only` : ""}. For any other range, SDK events by day and a CSV,
        use <Link href={`/publisher/reports${query}`}>Reports</Link>.
      </p>
      <AnalyticsTab tab={tab} token={token} filter={filter} />
    </>
  );
}

async function AnalyticsTab({
  tab,
  token,
  filter,
}: {
  tab: (typeof tabs)[number];
  token: string;
  filter: Parameters<typeof getDeliveryReport>[1];
}) {
  if (tab === "delivery") {
    const [delivery, performance] = await Promise.all([
      loadReport(() => getDeliveryReport(token, filter)),
      loadReport(() => getCampaignPerformance(token, filter)),
    ]);
    return (
      <ReportNotice result={delivery}>
        {(report) => (
          <AnalyticsDelivery
            delivery={report}
            performance={"data" in performance ? performance.data : undefined}
            filter={filter}
          />
        )}
      </ReportNotice>
    );
  }
  if (tab === "engagement") {
    const performance = await loadReport(() => getCampaignPerformance(token, filter));
    return (
      <ReportNotice result={performance}>
        {(report) => <AnalyticsEngagement performance={report} filter={filter} />}
      </ReportNotice>
    );
  }
  if (tab === "audience") {
    const audience = await loadReport(() => getAudienceReport(token, filter));
    return (
      <ReportNotice result={audience}>
        {(report) => <AnalyticsAudience audience={report} filter={filter} />}
      </ReportNotice>
    );
  }
  if (tab === "sales") {
    const commerce = await loadReport(() => getCommerceReport(token, filter));
    return (
      <ReportNotice result={commerce}>
        {(report) => <AnalyticsCommerce commerce={report} filter={filter} />}
      </ReportNotice>
    );
  }
  const earnings = await loadReport(() => getEarningsReport(token, filter));
  return (
    <ReportNotice result={earnings}>{(report) => <AnalyticsRevenue earnings={report} filter={filter} />}</ReportNotice>
  );
}
