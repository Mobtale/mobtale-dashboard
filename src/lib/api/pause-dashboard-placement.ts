import { backendPost } from "./backend-post";
import type { AdminPlacement } from "./types/admin-placement";

export function pauseDashboardPlacement(token: string, placementId: string): Promise<AdminPlacement> {
  return backendPost<AdminPlacement>(`/v1/dashboard/placements/${encodeURIComponent(placementId)}/pause`, token);
}
