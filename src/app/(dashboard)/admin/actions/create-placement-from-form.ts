"use server";

import { redirect } from "next/navigation";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { createPlacement } from "@/lib/api/create-placement";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { isTenantId } from "@/lib/tenants/is-tenant-id";
import { readGigTypes } from "@/lib/tenants/read-gig-types";
import { readTenantName } from "@/lib/tenants/read-tenant-name";

export async function createPlacementFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin/apps");
  const appId = formData.get("appId");
  if (!isTenantId(appId)) redirect("/admin/publishers");
  const appPath = `/admin/apps/${appId}`;
  const name = readTenantName(formData.get("name"));
  if (name === undefined) redirect(outcomePath(appPath, { ok: false, code: "INVALID_NAME" }));
  const gigTypes = readGigTypes(formData.getAll("gigTypes"));
  if (gigTypes === undefined) redirect(outcomePath(appPath, { ok: false, code: "INVALID_GIG_TYPES" }));
  const outcome = await runBackendAction(() => createPlacement(token, appId, { name, gigTypes }), "placementCreated");
  redirect(outcomePath(appPath, outcome));
}
