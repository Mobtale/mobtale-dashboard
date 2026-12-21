import { backendGet } from "./backend-get";
import type { SupportConversation } from "./types/support-conversation";

export function getSupportTicket(token: string, ticketId: string): Promise<SupportConversation> {
  return backendGet<SupportConversation>(`/v1/dashboard/support-tickets/${encodeURIComponent(ticketId)}`, token);
}
