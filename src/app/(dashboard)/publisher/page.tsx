import Link from "next/link";
import { FunnelBars } from "@/components/funnel-bars";
import { IntegrationHealth } from "@/components/integration-health";
import { LineChart } from "@/components/line-chart";
import { PageHead } from "@/components/page-head";
import { RangeLinks } from "@/components/range-links";
import { RecentEngagements } from "@/components/recent-engagements";
import { ReportNotice } from "@/components/report-notice";
import { StatCard } from "@/components/stat-card";
import { getAudienceReport } from "@/lib/api/get-audience-report";
import { getCampaignPerformance } from "@/lib/api/get-campaign-performance";
import { getEarningsReport } from "@/lib/api/get-earnings-report";
import { getIntegrationStatus } from "@/lib/api/get-integration-status";
import { listDashboardApps } from "@/lib/api/list-dashboard-apps";
import { listDashboardEngagements } from "@/lib/api/list-dashboard-engagements";
import { listPublisherCampaigns } from "@/lib/api/list-publisher-campaigns";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { getConfig } from "@/lib/config/get-config";
import { displayTimeZone } from "@/lib/format/display-time-zone";
import { formatCount } from "@/lib/format/format-count";
import { formatPaise } from "@/lib/format/format-paise";
import { percentOf } from "@/lib/format/percent-of";
import { daySeries } from "@/lib/publisher/day-series";
import { dateInZone } from "@/lib/reports/date-in-zone";
import { loadReport } from "@/lib/reports/load-report";
import { readReportFilter } from "@/lib/reports/read-report-filter";
import type { ReportSearchParams } from "@/lib/reports/report-search-params";

const path = "/publisher";
const recentEngagementCount = 5;

export default async function PublisherHomePage({ searchParams }: { searchParams: Promise<ReportSearchParams> }) {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, path);
  const now = new Date();
  const filter = readReportFilter(await searchParams, now, displayTimeZone, getConfig().reportDefaultDays);
  const [performance, audience, earnings, running, integration, apps, engagements] = await Promise.all([
    loadReport(() => getCampaignPerformance(token, filter)),
    loadReport(() => getAudienceReport(token, filter)),
    loadReport(() => getEarningsReport(token, filter)),
    loadReport(() => listPublisherCampaigns(token, { phase: "running" })),
    loadReport(() => getIntegrationStatus(token)),
    loadReport(() => listDashboardApps(token)),
    loadReport(() => listDashboardEngagements(token)),
  ]);

  const funnel = "data" in performance ? performance.data.totals : undefined;
  return (
    <>
      <PageHead
        title="Overview"
        description="How gigs perform in your apps, who they reach and what they earn you."
        actions={<RangeLinks path={path} today={dateInZone(now, displayTimeZone)} filter={filter} />}
      />
      <p className="label">
        {filter.from} to {filter.to}, in {displayTimeZone}
      </p>
      <div className="cards">
        <StatCard
          label="Your earnings"
          value={"data" in earnings ? formatPaise(earnings.data.totals.earnedPaise) : "—"}
          hint="Your share of verified engagements"
        />
        <StatCard
          label="Running campaigns"
          value={"data" in running ? `${running.data.items.length}${running.data.nextCursor ? "+" : ""}` : "—"}
          hint="Serving in your placements now"
        />
        <StatCard label="Impressions" value={funnel ? formatCount(funnel.impressions) : "—"} hint="Gigs shown" />
        <StatCard
          label="Verified engagements"
          value={funnel ? formatCount(funnel.verified) : "—"}
          hint="Completions Mobtale accepted"
        />
        <StatCard
          label="Active users"
          value={"data" in audience ? formatCount(audience.data.totals.activeUsers) : "—"}
          hint="Opened your app with the SDK"
        />
        <StatCard
          label="Users reached"
          value={"data" in audience ? formatCount(audience.data.totals.usersReached) : "—"}
          hint="Distinct users served a gig"
        />
        <StatCard
          label="Completion rate"
          value={funnel ? percentOf(funnel.verified, funnel.starts) : "—"}
          hint="Verified out of started"
        />
      </div>
      <div className="two-col">
        <section className="card panel">
          <h2>Earnings trend</h2>
          <p className="label">Your share by the day engagements were verified</p>
          <ReportNotice result={earnings}>
            {(report) => (
              <LineChart
                label="Earnings per day"
                formatValue={formatPaise}
                points={daySeries(
                  filter.from,
                  filter.to,
                  report.days.map((day) => ({ day: day.day, value: day.earnedPaise })),
                )}
              />
            )}
          </ReportNotice>
        </section>
        <section className="card panel">
          <h2>Integration health</h2>
          <p className="label">What your SDK last sent, per app and environment</p>
          {"data" in apps && "data" in integration ? (
            <IntegrationHealth apps={apps.data.items} integration={integration.data} />
          ) : (
            <ReportNotice result={"notice" in apps ? apps : integration}>{() => null}</ReportNotice>
          )}
          <p>
            <Link href="/publisher/apps">Manage configuration</Link>
          </p>
        </section>
      </div>
      <div className="two-col">
        <section className="card panel">
          <h2>Engagement funnel</h2>
          <p className="label">From gig served to verified completion</p>
          {funnel ? (
            <FunnelBars
              steps={[
                { label: "Served", value: funnel.served },
                { label: "Impressions", value: funnel.impressions },
                { label: "Started", value: funnel.starts },
                { label: "Verified", value: funnel.verified },
              ]}
            />
          ) : (
            <ReportNotice result={performance}>{() => null}</ReportNotice>
          )}
        </section>
        <section className="card panel">
          <h2>Recent engagements</h2>
          <p className="label">The newest gigs your users started</p>
          <ReportNotice result={engagements}>
            {(page) => <RecentEngagements engagements={page.items.slice(0, recentEngagementCount)} />}
          </ReportNotice>
        </section>
      </div>
    </>
  );
}
