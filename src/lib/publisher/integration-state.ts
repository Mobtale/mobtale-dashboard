import type { IntegrationStatus } from "../api/types/integration-status";

export type IntegrationState = { text: string; tone: "good" | "warn" | "neutral" };

// Healthy means events arrived within the recent window; an app with no
// status at all never sent an event.
export function integrationState(status: IntegrationStatus | undefined, recentWindowSeconds: number): IntegrationState {
  if (!status) return { text: "No events yet", tone: "neutral" };
  if (status.recentEvents > 0) return { text: "Sending events", tone: "good" };
  const hours = Math.round(recentWindowSeconds / 3600);
  return { text: `No events in ${hours} h`, tone: "warn" };
}
