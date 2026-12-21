import Link from "next/link";
import type { SupportTicket } from "@/lib/api/types/support-ticket";
import { formatDateTime } from "@/lib/format/format-date-time";
import { supportTopicLabels } from "@/lib/support/support-topic-labels";
import { ticketStatusPill } from "@/lib/support/ticket-status-pill";
import { StatusPill } from "./status-pill";

export function TicketsTable({
  tickets,
  supportPath,
  showOwner,
}: {
  tickets: SupportTicket[];
  supportPath: string;
  showOwner: boolean;
}) {
  if (tickets.length === 0) return <p className="label">No tickets here.</p>;
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Subject</th>
            <th>Topic</th>
            {showOwner ? <th>From</th> : null}
            <th>Status</th>
            <th>Last change</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => {
            const pill = ticketStatusPill[ticket.status];
            return (
              <tr key={ticket.ticketId}>
                <td>
                  <Link href={`${supportPath}/${encodeURIComponent(ticket.ticketId)}`}>{ticket.subject}</Link>
                </td>
                <td>{supportTopicLabels[ticket.topic]}</td>
                {showOwner ? (
                  <td>
                    {ticket.ownerKind === "brand" ? "Brand" : "Publisher"} <code>{ticket.ownerId}</code>
                  </td>
                ) : null}
                <td>
                  <StatusPill text={pill.text} tone={pill.tone} />
                </td>
                <td>{formatDateTime(ticket.updatedAt)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
