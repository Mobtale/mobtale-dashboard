import { backendGet } from "./backend-get";
import type { AdminPlacement } from "./types/admin-placement";

export function getPlacement(token: string, placementId: string): Promise<AdminPlacement> {
  return backendGet<AdminPlacement>(`/v1/admin/placements/${encodeURIComponent(placementId)}`, token);
}
