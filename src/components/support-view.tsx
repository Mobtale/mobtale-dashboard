import type { ActionSearchParams } from "@/lib/actions/action-search-params";
import { readActionNotice } from "@/lib/actions/read-action-notice";
import { listSupportTickets } from "@/lib/api/list-support-tickets";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { readPayoutCursor } from "@/lib/payouts/read-payout-cursor";
import { readTab } from "@/lib/publisher/read-tab";
import { loadReport } from "@/lib/reports/load-report";
import { roleBasePath } from "@/lib/roles/role-base-path";
import { ActionNoticeBanner } from "./action-notice-banner";
import { OpenTicketForm } from "./open-ticket-form";
import { PageHead } from "./page-head";
import { PagerLinks } from "./pager-links";
import { ReportNotice } from "./report-notice";
import { TabLinks } from "./tab-links";
import { TicketsTable } from "./tickets-table";

export type SupportSearchParams = ActionSearchParams & {
  status?: string | string[] | undefined;
  cursor?: string | string[] | undefined;
};

const statuses = ["all", "open", "answered", "closed"] as const;
const statusLabels = { all: "All", open: "Waiting on Mobtale", answered: "Answered", closed: "Closed" };

// The same page for every role: brands and publishers open tickets, Mobtale answers them.
export async function SupportView({ searchParams }: { searchParams: Promise<SupportSearchParams> }) {
  const { actor, token } = await requireSignedInActor();
  const supportPath = `${roleBasePath(actor.role)}/support`;
  requirePathAccess(actor.role, supportPath);
  const params = await searchParams;
  const status = readTab(params.status, statuses);
  const cursor = readPayoutCursor(params.cursor);
  const mobtale = actor.role === "super_admin";
  const base = status === "all" ? supportPath : `${supportPath}?status=${status}`;
  const page = await loadReport(() =>
    listSupportTickets(token, { status: status === "all" ? undefined : status, cursor }),
  );
  return (
    <>
      <PageHead
        title="Support"
        description={
          mobtale
            ? "Tickets from brands and publishers. Reply to answer them."
            : "Your tickets with Mobtale's team. You're told here when they reply."
        }
      />
      <ActionNoticeBanner notice={readActionNotice(params)} />
      <TabLinks
        tabs={statuses.map((s) => ({
          label: statusLabels[s],
          href: s === "all" ? supportPath : `${supportPath}?status=${s}`,
          active: s === status,
        }))}
      />
      <ReportNotice result={page}>
        {(data) => (
          <>
            <TicketsTable tickets={data.items} supportPath={supportPath} showOwner={mobtale} />
            <PagerLinks base={base} cursor={cursor} nextCursor={data.nextCursor} />
          </>
        )}
      </ReportNotice>
      {mobtale ? null : (
        <div className="forms">
          <OpenTicketForm />
        </div>
      )}
    </>
  );
}
