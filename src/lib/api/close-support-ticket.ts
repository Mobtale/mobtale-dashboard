import { backendPost } from "./backend-post";
import type { SupportTicket } from "./types/support-ticket";

export function closeSupportTicket(token: string, ticketId: string): Promise<SupportTicket> {
  return backendPost<SupportTicket>(`/v1/dashboard/support-tickets/${encodeURIComponent(ticketId)}/close`, token);
}
