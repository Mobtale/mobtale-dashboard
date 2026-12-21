import { backendPost } from "./backend-post";
import type { OpenSupportTicketRequest } from "./types/open-support-ticket-request";
import type { SupportConversation } from "./types/support-conversation";

export function openSupportTicket(token: string, request: OpenSupportTicketRequest): Promise<SupportConversation> {
  return backendPost<SupportConversation>("/v1/dashboard/support-tickets", token, request);
}
