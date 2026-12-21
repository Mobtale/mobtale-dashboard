import Link from "next/link";
import { notFound } from "next/navigation";
import { closeSupportTicketFromForm } from "@/app/(dashboard)/actions/close-support-ticket-from-form";
import { replyToSupportTicketFromForm } from "@/app/(dashboard)/actions/reply-to-support-ticket-from-form";
import type { ActionSearchParams } from "@/lib/actions/action-search-params";
import { readActionNotice } from "@/lib/actions/read-action-notice";
import { ApiError } from "@/lib/api/api-error";
import { getSupportTicket } from "@/lib/api/get-support-ticket";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { roleBasePath } from "@/lib/roles/role-base-path";
import { supportTopicLabels } from "@/lib/support/support-topic-labels";
import { ticketStatusPill } from "@/lib/support/ticket-status-pill";
import { isTenantId } from "@/lib/tenants/is-tenant-id";
import { ActionNoticeBanner } from "./action-notice-banner";
import { PageHead } from "./page-head";
import { StatusPill } from "./status-pill";
import { TicketMessages } from "./ticket-messages";

export async function TicketView({
  params,
  searchParams,
}: {
  params: Promise<{ ticketId: string }>;
  searchParams: Promise<ActionSearchParams>;
}) {
  const { actor, token } = await requireSignedInActor();
  const supportPath = `${roleBasePath(actor.role)}/support`;
  requirePathAccess(actor.role, supportPath);
  const { ticketId } = await params;
  if (!isTenantId(ticketId)) notFound();
  const ticket = await getSupportTicket(token, ticketId).catch((error: unknown) => {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  });
  const pill = ticketStatusPill[ticket.status];
  const mobtale = actor.role === "super_admin";
  return (
    <>
      <PageHead
        title={ticket.subject}
        description={`${supportTopicLabels[ticket.topic]}${mobtale ? ` · ${ticket.ownerKind} ${ticket.ownerId}` : ""}`}
        actions={<Link href={supportPath}>All tickets</Link>}
      />
      <ActionNoticeBanner notice={readActionNotice(await searchParams)} />
      <p>
        <StatusPill text={pill.text} tone={pill.tone} />
      </p>
      <TicketMessages messages={ticket.messages} />
      <div className="forms">
        <form action={replyToSupportTicketFromForm} className="card form">
          <h2>{mobtale ? "Answer" : "Reply"}</h2>
          {ticket.status === "closed" ? <p className="label">Replying opens the ticket again.</p> : null}
          <input type="hidden" name="ticketId" value={ticket.ticketId} />
          <label htmlFor="replyBody">Message</label>
          <textarea id="replyBody" name="body" required maxLength={5000} rows={5} />
          <button type="submit">Send reply</button>
        </form>
        {ticket.status === "closed" ? null : (
          <form action={closeSupportTicketFromForm} className="card form">
            <h2>Close the ticket</h2>
            <p className="label">When the problem is sorted out. A new reply opens it again.</p>
            <input type="hidden" name="ticketId" value={ticket.ticketId} />
            <button type="submit" className="quiet">
              Close ticket
            </button>
          </form>
        )}
      </div>
    </>
  );
}
