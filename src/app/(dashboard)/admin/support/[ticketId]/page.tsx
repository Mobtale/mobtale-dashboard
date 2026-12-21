import { TicketView } from "@/components/ticket-view";
import type { ActionSearchParams } from "@/lib/actions/action-search-params";

export default function TicketPage({
  params,
  searchParams,
}: {
  params: Promise<{ ticketId: string }>;
  searchParams: Promise<ActionSearchParams>;
}) {
  return <TicketView params={params} searchParams={searchParams} />;
}
