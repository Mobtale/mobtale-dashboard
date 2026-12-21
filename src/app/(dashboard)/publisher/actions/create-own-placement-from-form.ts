"use server";

import { redirect } from "next/navigation";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { createDashboardPlacement } from "@/lib/api/create-dashboard-placement";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { isTenantId } from "@/lib/tenants/is-tenant-id";
import { readGigTypes } from "@/lib/tenants/read-gig-types";
import { readTenantName } from "@/lib/tenants/read-tenant-name";

export async function createOwnPlacementFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/publisher/apps");
  const appId = formData.get("appId");
  if (!isTenantId(appId)) redirect("/publisher/apps");
  const appPath = `/publisher/apps/${appId}`;
  const name = readTenantName(formData.get("name"));
  if (name === undefined) redirect(outcomePath(appPath, { ok: false, code: "INVALID_NAME" }));
  const gigTypes = readGigTypes(formData.getAll("gigTypes"));
  if (gigTypes === undefined) redirect(outcomePath(appPath, { ok: false, code: "INVALID_GIG_TYPES" }));
  const outcome = await runBackendAction(
    () => createDashboardPlacement(token, appId, { name, gigTypes }),
    "placementCreated",
  );
  redirect(outcomePath(appPath, outcome));
}
