import type { Announcement } from "@/lib/api/types/announcement";
import { formatDateTime } from "@/lib/format/format-date-time";
import { announcementAudienceLabels } from "@/lib/notices/announcement-audience-labels";

export function AnnouncementsList({ items, showAudience }: { items: Announcement[]; showAudience: boolean }) {
  if (items.length === 0) return <p className="label">No announcements from Mobtale yet.</p>;
  return (
    <ul className="feed">
      {items.map((item) => (
        <li key={item.announcementId} className="card feed-item">
          <div>
            <strong>{item.title}</strong>
            <p className="pre-line">{item.body}</p>
            <div className="label">
              {formatDateTime(item.createdAt)}
              {showAudience ? ` · ${announcementAudienceLabels[item.audience]}` : ""}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
