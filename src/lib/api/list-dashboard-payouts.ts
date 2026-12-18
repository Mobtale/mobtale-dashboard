import { backendGet } from "./backend-get";
import type { PayoutHistoryPage } from "./types/payout-history-page";

export function listDashboardPayouts(token: string, cursor?: string): Promise<PayoutHistoryPage> {
  const query = cursor ? `?cursor=${encodeURIComponent(cursor)}` : "";
  return backendGet<PayoutHistoryPage>(`/v1/dashboard/payouts${query}`, token);
}
