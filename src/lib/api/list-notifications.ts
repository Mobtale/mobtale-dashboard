import { backendGet } from "./backend-get";
import { listQuery } from "./list-query";
import type { NotificationPage } from "./types/notification-page";

export function listNotifications(token: string, cursor?: string, limit?: number): Promise<NotificationPage> {
  return backendGet<NotificationPage>(
    `/v1/dashboard/notifications${listQuery({ cursor, limit: limit === undefined ? undefined : String(limit) })}`,
    token,
  );
}
