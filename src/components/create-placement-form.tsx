import { createPlacementFromForm } from "@/app/(dashboard)/admin/actions/create-placement-from-form";
import { gigTypeLabels } from "@/lib/tenants/gig-type-labels";
import { gigTypes } from "@/lib/tenants/gig-types";
import { tenantNameMaxLength } from "@/lib/tenants/tenant-name-max-length";

export function CreatePlacementForm({ appId }: { appId: string }) {
  return (
    <form action={createPlacementFromForm} className="card form">
      <h2>Add a placement</h2>
      <p className="label">A place in the app where gigs can show, such as an Earn tab.</p>
      <input type="hidden" name="appId" value={appId} />
      <label htmlFor="placementName">Name</label>
      <input id="placementName" name="name" required maxLength={tenantNameMaxLength} />
      <fieldset>
        <legend>Gig types</legend>
        {gigTypes.map((gigType) => (
          <label key={gigType} className="confirm">
            <input type="checkbox" name="gigTypes" value={gigType} defaultChecked />
            {gigTypeLabels[gigType]}
          </label>
        ))}
      </fieldset>
      <button type="submit">Add placement</button>
    </form>
  );
}
