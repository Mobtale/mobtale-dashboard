import { backendPost } from "./backend-post";
import type { SupportConversation } from "./types/support-conversation";

export function replyToSupportTicket(token: string, ticketId: string, body: string): Promise<SupportConversation> {
  return backendPost<SupportConversation>(
    `/v1/dashboard/support-tickets/${encodeURIComponent(ticketId)}/messages`,
    token,
    { body },
  );
}
