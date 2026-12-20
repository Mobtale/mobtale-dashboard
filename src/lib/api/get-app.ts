import { backendGet } from "./backend-get";
import type { App } from "./types/app";

export function getApp(token: string, appId: string): Promise<App> {
  return backendGet<App>(`/v1/admin/apps/${encodeURIComponent(appId)}`, token);
}
