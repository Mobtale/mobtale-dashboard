import { backendPost } from "./backend-post";
import type { App } from "./types/app";
import type { CreateAppRequest } from "./types/create-app-request";

export function createApp(token: string, publisherId: string, request: CreateAppRequest): Promise<App> {
  return backendPost<App>(`/v1/admin/publishers/${encodeURIComponent(publisherId)}/apps`, token, request);
}
