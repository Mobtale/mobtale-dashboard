import { postAnnouncementFromForm } from "@/app/(dashboard)/admin/actions/post-announcement-from-form";
import { announcementAudienceLabels } from "@/lib/notices/announcement-audience-labels";

export function PostAnnouncementForm() {
  return (
    <form action={postAnnouncementFromForm} className="card form">
      <h2>Post an announcement</h2>
      <p className="label">It shows at once on the dashboards of everyone you pick.</p>
      <label htmlFor="audience">Who sees it</label>
      <select id="audience" name="audience" required defaultValue="everyone">
        {Object.entries(announcementAudienceLabels).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      <label htmlFor="announcementTitle">Title</label>
      <input id="announcementTitle" name="title" required maxLength={120} />
      <label htmlFor="announcementBody">Message</label>
      <textarea id="announcementBody" name="body" required maxLength={4000} rows={5} />
      <label className="confirm">
        <input type="checkbox" name="confirmed" required />
        Everyone I picked can read this
      </label>
      <button type="submit">Post</button>
    </form>
  );
}
