import { CreateCampaignForm } from "@/components/create-campaign-form";
import { listAllBrands } from "@/lib/api/list-all-brands";
import { listPlacementChoices } from "@/lib/api/list-placement-choices";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { displayTimeZone } from "@/lib/format/display-time-zone";

export default async function NewCampaignPage() {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin/campaigns");
  const [brands, placements] = await Promise.all([listAllBrands(token), listPlacementChoices(token)]);

  return (
    <>
      <h1>New campaign</h1>
      {brands.length === 0 ? (
        <p className="label">Add a brand first.</p>
      ) : (
        <CreateCampaignForm brands={brands} placements={placements} timeZone={displayTimeZone} />
      )}
    </>
  );
}
