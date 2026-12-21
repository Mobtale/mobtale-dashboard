import Link from "next/link";
import type { Notification } from "@/lib/api/types/notification";
import { formatDateTime } from "@/lib/format/format-date-time";
import { safeDashboardLink } from "@/lib/notices/safe-dashboard-link";

export function NotificationsList({ items }: { items: Notification[] }) {
  if (items.length === 0)
    return <p className="label">Nothing yet. You'll see campaign, payout, SDK and support news here.</p>;
  return (
    <ul className="feed">
      {items.map((item) => {
        const link = safeDashboardLink(item.link);
        return (
          <li key={item.notificationId} className="card feed-item">
            <div>
              <strong>{item.title}</strong>
              <p>{item.body}</p>
              <div className="label">{formatDateTime(item.createdAt)}</div>
            </div>
            {link ? <Link href={link}>Open</Link> : null}
          </li>
        );
      })}
    </ul>
  );
}
