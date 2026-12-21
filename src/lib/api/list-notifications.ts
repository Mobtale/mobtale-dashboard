import { backendGet } from "./backend-get";
import { listQuery } from "./list-query";
import type { NotificationPage } from "./types/notification-page";

export function listNotifications(token: string, cursor?: string): Promise<NotificationPage> {
  return backendGet<NotificationPage>(`/v1/dashboard/notifications${listQuery({ cursor })}`, token);
}
