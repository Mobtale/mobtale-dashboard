import type { FormAction } from "@/lib/actions/form-action";
import { platforms } from "@/lib/tenants/platforms";
import { tenantNameMaxLength } from "@/lib/tenants/tenant-name-max-length";

// publisherId is only for an admin adding an app to some publisher; a
// publisher adds to its own.
export function CreateAppForm({ action, publisherId }: { action: FormAction; publisherId?: string }) {
  return (
    <form action={action} className="card form">
      <h2>Add an app</h2>
      {publisherId ? <input type="hidden" name="publisherId" value={publisherId} /> : null}
      <label htmlFor="appName">Name</label>
      <input id="appName" name="name" required maxLength={tenantNameMaxLength} />
      <label htmlFor="platform">Platform</label>
      <select id="platform" name="platform" required>
        {platforms.map((platform) => (
          <option key={platform} value={platform}>
            {platform}
          </option>
        ))}
      </select>
      <button type="submit">Add app</button>
    </form>
  );
}
