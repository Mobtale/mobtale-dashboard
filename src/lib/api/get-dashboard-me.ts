import { backendGet } from "./backend-get";
import type { DashboardActor } from "./types/dashboard-actor";

export function getDashboardMe(token: string): Promise<DashboardActor> {
  return backendGet<DashboardActor>("/v1/dashboard/me", token);
}
