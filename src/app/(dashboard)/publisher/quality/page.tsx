import { EngagementsTable } from "@/components/engagements-table";
import { PageHead } from "@/components/page-head";
import { RangeLinks } from "@/components/range-links";
import { ReportNotice } from "@/components/report-notice";
import { StatCard } from "@/components/stat-card";
import { TabLinks } from "@/components/tab-links";
import { getCampaignPerformance } from "@/lib/api/get-campaign-performance";
import { listDashboardEngagements } from "@/lib/api/list-dashboard-engagements";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { getConfig } from "@/lib/config/get-config";
import { displayTimeZone } from "@/lib/format/display-time-zone";
import { formatCount } from "@/lib/format/format-count";
import { percentOf } from "@/lib/format/percent-of";
import { readTab } from "@/lib/publisher/read-tab";
import { dateInZone } from "@/lib/reports/date-in-zone";
import { loadReport } from "@/lib/reports/load-report";
import { readReportFilter } from "@/lib/reports/read-report-filter";
import { reportQuery } from "@/lib/reports/report-query";
import type { ReportSearchParams } from "@/lib/reports/report-search-params";

const path = "/publisher/quality";
const tabs = ["overview", "rejected", "reversed"] as const;

export default async function PublisherQualityPage({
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
  const tabLinks = (
    <TabLinks
      tabs={[
        { label: "Overview", href: `${path}${query}&tab=overview`, active: tab === "overview" },
        { label: "Rejected", href: `${path}${query}&tab=rejected`, active: tab === "rejected" },
        { label: "Reversed", href: `${path}${query}&tab=reversed`, active: tab === "reversed" },
      ]}
    />
  );
  const head = (
    <PageHead
      title="Fraud & quality"
      description="How many completions Mobtale accepted, refused or took back."
      actions={
        tab === "overview" ? (
          <RangeLinks path={path} today={dateInZone(now, displayTimeZone)} filter={filter} keep="&tab=overview" />
        ) : undefined
      }
    />
  );

  if (tab !== "overview") {
    const page = await loadReport(() => listDashboardEngagements(token, { status: tab }));
    return (
      <>
        {head}
        {tabLinks}
        <p className="label">The newest {tab} engagements. Older ones are in Transactions.</p>
        <ReportNotice result={page}>{(list) => <EngagementsTable engagements={list.items} />}</ReportNotice>
      </>
    );
  }

  const performance = await loadReport(() => getCampaignPerformance(token, filter));
  return (
    <>
      {head}
      {tabLinks}
      <p className="label">
        Completions decided from {filter.from} to {filter.to}.
      </p>
      <ReportNotice result={performance}>
        {(report) => {
          const t = report.totals;
          const submitted = t.verified + t.reversed + t.rejected;
          return (
            <div className="cards">
              <StatCard label="Submitted completions" value={formatCount(submitted)} hint="Sent for verification" />
              <StatCard label="Verified" value={formatCount(t.verified)} hint="Accepted and still standing" />
              <StatCard label="Rejected" value={formatCount(t.rejected)} hint="Refused when submitted" />
              <StatCard label="Reversed" value={formatCount(t.reversed)} hint="Accepted, then taken back" />
              <StatCard
                label="Invalid rate"
                value={percentOf(t.rejected + t.reversed, submitted)}
                hint="Rejected or reversed"
              />
            </div>
          );
        }}
      </ReportNotice>
      <p className="notice">
        Mobtale checks every completion on its servers before it pays. It doesn't show why a completion was rejected, so
        its checks can't be worked around. A reversal shows its reason, such as fraud or a brand refund.
      </p>
    </>
  );
}
