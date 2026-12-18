import { backendGet } from "./backend-get";
import type { AppList } from "./types/app-list";

export function listPublisherApps(token: string, publisherId: string): Promise<AppList> {
  return backendGet<AppList>(`/v1/admin/publishers/${encodeURIComponent(publisherId)}/apps`, token);
}
