import { createPublisherFromForm } from "@/app/(dashboard)/admin/actions/create-publisher-from-form";
import { tenantNameMaxLength } from "@/lib/tenants/tenant-name-max-length";

export function CreatePublisherForm() {
  return (
    <form action={createPublisherFromForm} className="card form">
      <h2>Add a publisher</h2>
      <label htmlFor="publisherName">Name</label>
      <input id="publisherName" name="name" required maxLength={tenantNameMaxLength} />
      <button type="submit">Add publisher</button>
    </form>
  );
}
