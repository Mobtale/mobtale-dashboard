import { backendGet } from "./backend-get";
import type { PublisherPayable } from "./types/publisher-payable";

export function getDashboardEarnings(token: string): Promise<PublisherPayable> {
  return backendGet<PublisherPayable>("/v1/dashboard/earnings", token);
}
