import { backendGet } from "./backend-get";
import type { BlockedCategories } from "./types/blocked-categories";

export function listDashboardBlockedCategories(token: string): Promise<BlockedCategories> {
  return backendGet<BlockedCategories>("/v1/dashboard/blocked-categories", token);
}
