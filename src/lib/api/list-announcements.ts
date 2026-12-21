import { backendGet } from "./backend-get";
import { listQuery } from "./list-query";
import type { AnnouncementPage } from "./types/announcement-page";

export function listAnnouncements(token: string, cursor?: string): Promise<AnnouncementPage> {
  return backendGet<AnnouncementPage>(`/v1/dashboard/announcements${listQuery({ cursor })}`, token);
}
