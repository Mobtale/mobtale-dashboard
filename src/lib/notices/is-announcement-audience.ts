import type { AnnouncementAudience } from "../api/types/announcement-audience";
import { announcementAudienceLabels } from "./announcement-audience-labels";

export function isAnnouncementAudience(value: unknown): value is AnnouncementAudience {
  return typeof value === "string" && Object.hasOwn(announcementAudienceLabels, value);
}
