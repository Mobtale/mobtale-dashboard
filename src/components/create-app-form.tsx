import { createAppFromForm } from "@/app/(dashboard)/admin/actions/create-app-from-form";
import { platforms } from "@/lib/tenants/platforms";
import { tenantNameMaxLength } from "@/lib/tenants/tenant-name-max-length";

export function CreateAppForm({ publisherId }: { publisherId: string }) {
  return (
    <form action={createAppFromForm} className="card form">
      <h2>Add an app</h2>
      <input type="hidden" name="publisherId" value={publisherId} />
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
