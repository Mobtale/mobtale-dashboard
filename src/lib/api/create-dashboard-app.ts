import { backendPost } from "./backend-post";
import type { App } from "./types/app";
import type { CreateAppRequest } from "./types/create-app-request";

export function createDashboardApp(token: string, request: CreateAppRequest): Promise<App> {
  return backendPost<App>("/v1/dashboard/apps", token, request);
}
