"use server";

import { redirect } from "next/navigation";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { pauseDashboardPlacement } from "@/lib/api/pause-dashboard-placement";
import { resumeDashboardPlacement } from "@/lib/api/resume-dashboard-placement";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { placementReturnPath } from "@/lib/publisher/placement-return-path";
import { isTenantId } from "@/lib/tenants/is-tenant-id";

// One action for both buttons; the form says which with paused=true or false.
export async function setOwnPlacementPausedFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/publisher/apps");
  const appId = formData.get("appId");
  const placementId = formData.get("placementId");
  if (!isTenantId(appId) || !isTenantId(placementId)) redirect("/publisher/apps");
  const back = placementReturnPath(appId, formData.get("from"));
  const pause = formData.get("paused") === "true";
  const outcome = await runBackendAction(
    () => (pause ? pauseDashboardPlacement(token, placementId) : resumeDashboardPlacement(token, placementId)),
    pause ? "placementPaused" : "placementResumed",
  );
  redirect(outcomePath(back, outcome));
}
