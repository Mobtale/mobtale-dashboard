import { backendPost } from "./backend-post";
import type { Announcement } from "./types/announcement";
import type { PostAnnouncementRequest } from "./types/post-announcement-request";

export function postAnnouncement(token: string, request: PostAnnouncementRequest): Promise<Announcement> {
  return backendPost<Announcement>("/v1/admin/announcements", token, request);
}
