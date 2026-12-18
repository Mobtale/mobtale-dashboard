import { backendPost } from "./backend-post";
import type { CreateDashboardUserRequest } from "./types/create-dashboard-user-request";
import type { IssuedDashboardUser } from "./types/issued-dashboard-user";

export function createDashboardUser(token: string, request: CreateDashboardUserRequest): Promise<IssuedDashboardUser> {
  return backendPost<IssuedDashboardUser>("/v1/admin/dashboard-users", token, request);
}
