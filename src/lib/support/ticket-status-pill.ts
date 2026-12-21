import type { SupportTicketStatus } from "../api/types/support-ticket-status";

// Open waits on Mobtale, answered waits on the customer.
export const ticketStatusPill: Record<SupportTicketStatus, { text: string; tone: "good" | "warn" | "neutral" }> = {
  open: { text: "Waiting on Mobtale", tone: "warn" },
  answered: { text: "Answered", tone: "good" },
  closed: { text: "Closed", tone: "neutral" },
};
