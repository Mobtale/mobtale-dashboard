import { backendGet } from "./backend-get";
import { listQuery } from "./list-query";
import type { SupportTicketPage } from "./types/support-ticket-page";
import type { SupportTicketStatus } from "./types/support-ticket-status";

export function listSupportTickets(
  token: string,
  options: { status?: SupportTicketStatus | undefined; cursor?: string | undefined } = {},
): Promise<SupportTicketPage> {
  return backendGet<SupportTicketPage>(
    `/v1/dashboard/support-tickets${listQuery({ status: options.status, cursor: options.cursor })}`,
    token,
  );
}
