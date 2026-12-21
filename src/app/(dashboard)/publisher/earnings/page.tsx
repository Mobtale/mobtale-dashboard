import { setOwnPayoutProfileFromForm } from "@/app/(dashboard)/publisher/actions/set-own-payout-profile-from-form";
import { ActionNoticeBanner } from "@/components/action-notice-banner";
import { EarningsBreakdownTable } from "@/components/earnings-breakdown-table";
import { PayoutProfileCard } from "@/components/payout-profile-card";
import { SetPayoutProfileForm } from "@/components/set-payout-profile-form";
import { readActionNotice } from "@/lib/actions/read-action-notice";
import { getDashboardPayoutProfile } from "@/lib/api/get-dashboard-payout-profile";
import { loadPayoutProfile } from "@/lib/payouts/load-payout-profile";
import { EarningsByPlacementTable } from "@/components/earnings-by-placement-table";
import { LineChart } from "@/components/line-chart";
import { PageHead } from "@/components/page-head";
import { PagerLinks } from "@/components/pager-links";
import { PayoutHistoryTable } from "@/components/payout-history-table";
import { RangeLinks } from "@/components/range-links";
import { ReportNotice } from "@/components/report-notice";
import { EarningsRateCards } from "@/components/earnings-rate-cards";
import { StatCard } from "@/components/stat-card";
import { TabLinks } from "@/components/tab-links";
import { getDashboardEarnings } from "@/lib/api/get-dashboard-earnings";
import { getEarningsReport } from "@/lib/api/get-earnings-report";
import { listDashboardPayouts } from "@/lib/api/list-dashboard-payouts";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { getConfig } from "@/lib/config/get-config";
import { displayTimeZone } from "@/lib/format/display-time-zone";
import { formatPaise } from "@/lib/format/format-paise";
import { readPayoutCursor } from "@/lib/payouts/read-payout-cursor";
import { daySeries } from "@/lib/publisher/day-series";
import { readTab } from "@/lib/publisher/read-tab";
import { dateInZone } from "@/lib/reports/date-in-zone";
import { loadReport } from "@/lib/reports/load-report";
import { readReportFilter } from "@/lib/reports/read-report-filter";
import { reportQuery } from "@/lib/reports/report-query";
import type { ReportSearchParams } from "@/lib/reports/report-search-params";
import type { ActionSearchParams } from "@/lib/actions/action-search-params";

const path = "/publisher/earnings";
const tabs = ["overview", "breakdown", "payouts", "profile"] as const;

export default async function EarningsPage({
  searchParams,
}: {
  searchParams: Promise<
    ReportSearchParams & ActionSearchParams & { tab?: string | string[]; cursor?: string | string[] }
  >;
}) {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, path);
  const params = await searchParams;
  const cursor = readPayoutCursor(params.cursor);
  // An old payout link carries only a cursor, so it still opens the payouts.
  const tab = cursor && params.tab === undefined ? "payouts" : readTab(params.tab, tabs);
  const now = new Date();
  const filter = readReportFilter(params, now, displayTimeZone, getConfig().reportDefaultDays);
  const query = reportQuery(filter);
  const earnings = await getDashboardEarnings(token);

  return (
    <>
      <PageHead
        title="Earnings"
        description="What Mobtale owes you, what you earned and what has been paid out."
        actions={
          tab === "payouts" || tab === "profile" ? undefined : (
            <RangeLinks path={path} today={dateInZone(now, displayTimeZone)} filter={filter} keep={`&tab=${tab}`} />
          )
        }
      />
      <div className="cards">
        <StatCard label="Owed to you now" value={formatPaise(earnings.owedPaise)} hint="Not yet paid out" />
        <StatCard
          label="Revenue share"
          value={formatPaise(earnings.revenueSharePaise)}
          hint="From verified engagements"
        />
        <StatCard
          label="Credits redeemed in your app"
          value={formatPaise(earnings.redeemedPaise)}
          hint="Mobtale pays these back"
        />
        <StatCard label="Paid out so far" value={formatPaise(earnings.paidOutPaise)} hint="Every payout recorded" />
      </div>
      <div style={{ marginTop: 16 }}>
        <TabLinks
          tabs={[
            { label: "Overview", href: `${path}${query}&tab=overview`, active: tab === "overview" },
            { label: "Breakdown", href: `${path}${query}&tab=breakdown`, active: tab === "breakdown" },
            { label: "Payout history", href: `${path}?tab=payouts`, active: tab === "payouts" },
            { label: "Payment profile", href: `${path}?tab=profile`, active: tab === "profile" },
          ]}
        />
      </div>
      <ActionNoticeBanner notice={readActionNotice(params)} />
      <EarningsTab tab={tab} token={token} filter={filter} cursor={cursor} owner={actor.teamRole === "owner"} />
    </>
  );
}

async function EarningsTab({
  tab,
  token,
  filter,
  cursor,
  owner,
}: {
  tab: (typeof tabs)[number];
  token: string;
  filter: Parameters<typeof getEarningsReport>[1];
  cursor: string | undefined;
  owner: boolean;
}) {
  if (tab === "profile") {
    const load = await loadPayoutProfile(() => getDashboardPayoutProfile(token));
    if (load.state === "off")
      return (
        <p className="label">Payment profiles aren't switched on for Mobtale yet. Mobtale's team can turn them on.</p>
      );
    return (
      <>
        {load.state === "set" ? (
          <PayoutProfileCard profile={load.profile} />
        ) : (
          <p className="label">No payment profile yet. Mobtale needs one to pay you.</p>
        )}
        {owner ? (
          <div className="forms">
            <SetPayoutProfileForm action={setOwnPayoutProfileFromForm} replacing={load.state === "set"} />
          </div>
        ) : (
          <p className="label">Only an owner of your team can add or change the payment profile.</p>
        )}
      </>
    );
  }
  if (tab === "payouts") {
    const payouts = await listDashboardPayouts(token, cursor);
    return (
      <>
        <PayoutHistoryTable payouts={payouts.items} />
        <PagerLinks base={`${path}?tab=payouts`} cursor={cursor} nextCursor={payouts.nextCursor} />
        <p className="label">Mobtale records each payout when it sends the money.</p>
      </>
    );
  }
  const report = await loadReport(() => getEarningsReport(token, filter));
  if (tab === "breakdown") {
    return (
      <>
        <p className="label">
          Your share by day, placement and campaign, {filter.from} to {filter.to}. What brands paid and Mobtale's margin
          are not shown.
        </p>
        <ReportNotice result={report}>{(data) => <EarningsBreakdownTable report={data} />}</ReportNotice>
      </>
    );
  }
  return (
    <ReportNotice result={report}>
      {(data) => (
        <>
          <div className="cards">
            <StatCard
              label="Earned in this range"
              value={formatPaise(data.totals.earnedPaise)}
              hint={`${filter.from} to ${filter.to}`}
            />
            <StatCard
              label="Taken back in this range"
              value={formatPaise(data.totals.reversedPaise)}
              hint="Reversed engagements"
            />
            <EarningsRateCards report={data} />
          </div>
          <div className="two-col">
            <section className="card panel">
              <h2>Earnings per day</h2>
              <LineChart
                label="Your earnings"
                formatValue={formatPaise}
                points={daySeries(
                  filter.from,
                  filter.to,
                  data.days.map((day) => ({ day: day.day, value: day.earnedPaise })),
                )}
              />
            </section>
            <section className="card panel">
              <h2>By placement</h2>
              <EarningsByPlacementTable report={data} />
            </section>
          </div>
        </>
      )}
    </ReportNotice>
  );
}
