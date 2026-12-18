import { backendGet } from "./backend-get";
import type { AdminPlacementList } from "./types/admin-placement-list";

export function listAppPlacements(token: string, appId: string): Promise<AdminPlacementList> {
  return backendGet<AdminPlacementList>(`/v1/admin/apps/${encodeURIComponent(appId)}/placements`, token);
}
