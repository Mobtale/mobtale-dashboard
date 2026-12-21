import { setOwnPlacementPausedFromForm } from "@/app/(dashboard)/publisher/actions/set-own-placement-paused-from-form";
import type { AdminPlacement } from "@/lib/api/types/admin-placement";

export function PlacementPauseForm({ placement, from }: { placement: AdminPlacement; from?: "placements" }) {
  const paused = placement.pausedAt !== undefined;
  return (
    <form action={setOwnPlacementPausedFromForm}>
      <input type="hidden" name="appId" value={placement.appId} />
      <input type="hidden" name="placementId" value={placement.placementId} />
      <input type="hidden" name="paused" value={paused ? "false" : "true"} />
      {from ? <input type="hidden" name="from" value={from} /> : null}
      <button type="submit" className={paused ? undefined : "quiet"}>
        {paused ? "Resume" : "Pause"}
      </button>
    </form>
  );
}
