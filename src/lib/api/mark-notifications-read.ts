import { backendPost } from "./backend-post";
import type { NotificationsRead } from "./types/notifications-read";

export function markNotificationsRead(token: string): Promise<NotificationsRead> {
  return backendPost<NotificationsRead>("/v1/dashboard/notifications/read", token);
}
