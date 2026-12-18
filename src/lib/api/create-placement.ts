import { backendPost } from "./backend-post";
import type { AdminPlacement } from "./types/admin-placement";
import type { CreatePlacementRequest } from "./types/create-placement-request";

export function createPlacement(
  token: string,
  appId: string,
  request: CreatePlacementRequest,
): Promise<AdminPlacement> {
  return backendPost<AdminPlacement>(`/v1/admin/apps/${encodeURIComponent(appId)}/placements`, token, request);
}
