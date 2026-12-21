import { openSupportTicketFromForm } from "@/app/(dashboard)/actions/open-support-ticket-from-form";
import { supportTopicLabels } from "@/lib/support/support-topic-labels";

export function OpenTicketForm() {
  return (
    <form action={openSupportTicketFromForm} className="card form">
      <h2>Ask Mobtale for help</h2>
      <p className="label">Your teammates see the ticket too. Leave out passwords and API keys.</p>
      <label htmlFor="ticketSubject">Subject</label>
      <input id="ticketSubject" name="subject" required maxLength={150} />
      <label htmlFor="ticketTopic">Topic</label>
      <select id="ticketTopic" name="topic" required defaultValue="integration">
        {Object.entries(supportTopicLabels).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      <label htmlFor="ticketBody">What's happening</label>
      <textarea id="ticketBody" name="body" required maxLength={5000} rows={6} />
      <button type="submit">Open ticket</button>
    </form>
  );
}
