import Link from "next/link";
import { EngagementsTable } from "@/components/engagements-table";
import { PageHead } from "@/components/page-head";
import { PagerLinks } from "@/components/pager-links";
import { RedemptionsTable } from "@/components/redemptions-table";
import { ReportNotice } from "@/components/report-notice";
import { TabLinks } from "@/components/tab-links";
import { listDashboardEngagements } from "@/lib/api/list-dashboard-engagements";
import { listDashboardRedemptions } from "@/lib/api/list-dashboard-redemptions";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { readPayoutCursor } from "@/lib/payouts/read-payout-cursor";
import { labelOf } from "@/lib/publisher/label-of";
import { readTab } from "@/lib/publisher/read-tab";
import { loadReport } from "@/lib/reports/load-report";

const path = "/publisher/transactions";
const kinds = ["engagements", "redemptions"] as const;
const engagementFilters = ["all", "started", "verified", "rejected", "reversed"] as const;
const redemptionFilters = ["all", "confirmed", "reserved", "cancelled", "expired"] as const;

type Params = { tab?: string | string[]; status?: string | string[]; cursor?: string | string[] };

export default async function PublisherTransactionsPage({ searchParams }: { searchParams: Promise<Params> }) {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, path);
  const params = await searchParams;
  const kind = readTab(params.tab, kinds);
  const cursor = readPayoutCursor(params.cursor);
  const kindTabs = (
    <TabLinks
      tabs={[
        { label: "Engagements", href: `${path}?tab=engagements`, active: kind === "engagements" },
        { label: "Credit redemptions", href: `${path}?tab=redemptions`, active: kind === "redemptions" },
      ]}
    />
  );
  const head = (
    <PageHead
      title="Transactions"
      description="Each engagement in your apps and each order paid partly with credits."
    />
  );

  if (kind === "engagements") {
    const status = readTab(params.status, engagementFilters);
    const base = `${path}?tab=engagements&status=${status}`;
    const page = await loadReport(() =>
      listDashboardEngagements(token, { status: status === "all" ? undefined : status, cursor }),
    );
    return (
      <>
        {head}
        {kindTabs}
        <StatusChips base={`${path}?tab=engagements`} filters={engagementFilters} active={status} />
        <ReportNotice result={page}>
          {(list) => (
            <>
              <EngagementsTable engagements={list.items} />
              <PagerLinks base={base} cursor={cursor} nextCursor={list.nextCursor} />
            </>
          )}
        </ReportNotice>
        <p className="label">Your share is what the ledger booked to you when Mobtale verified the engagement.</p>
      </>
    );
  }

  const status = readTab(params.status, redemptionFilters);
  const base = `${path}?tab=redemptions&status=${status}`;
  const page = await loadReport(() =>
    listDashboardRedemptions(token, { status: status === "all" ? undefined : status, cursor }),
  );
  return (
    <>
      {head}
      {kindTabs}
      <StatusChips base={`${path}?tab=redemptions`} filters={redemptionFilters} active={status} />
      <ReportNotice result={page}>
        {(list) => (
          <>
            <RedemptionsTable redemptions={list.items} />
            <PagerLinks base={base} cursor={cursor} nextCursor={list.nextCursor} />
          </>
        )}
      </ReportNotice>
      <p className="label">Your users' credits held for an order, then spent or released.</p>
    </>
  );
}

function StatusChips({ base, filters, active }: { base: string; filters: readonly string[]; active: string }) {
  return (
    <div className="range-links" style={{ marginBottom: 12 }}>
      {filters.map((filter) => (
        <Link key={filter} href={`${base}&status=${filter}`} className={filter === active ? "chip active" : "chip"}>
          {labelOf(filter)}
        </Link>
      ))}
    </div>
  );
}
