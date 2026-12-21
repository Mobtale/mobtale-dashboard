import type { SupportMessage } from "@/lib/api/types/support-message";
import { formatDateTime } from "@/lib/format/format-date-time";

export function TicketMessages({ messages }: { messages: SupportMessage[] }) {
  return (
    <ul className="feed">
      {messages.map((message) => (
        <li key={message.messageId} className={message.fromMobtale ? "card feed-item mobtale" : "card feed-item"}>
          <div>
            <strong>{message.fromMobtale ? `${message.authorName}, Mobtale` : message.authorName}</strong>
            <p className="pre-line">{message.body}</p>
            <div className="label">{formatDateTime(message.createdAt)}</div>
          </div>
        </li>
      ))}
    </ul>
  );
}
