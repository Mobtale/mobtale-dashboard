"use server";

import { redirect } from "next/navigation";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { createApp } from "@/lib/api/create-app";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { isPlatform } from "@/lib/tenants/is-platform";
import { isTenantId } from "@/lib/tenants/is-tenant-id";
import { readTenantName } from "@/lib/tenants/read-tenant-name";

export async function createAppFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin/publishers");
  const publisherId = formData.get("publisherId");
  if (!isTenantId(publisherId)) redirect("/admin/publishers");
  const publisherPath = `/admin/publishers/${publisherId}`;
  const name = readTenantName(formData.get("name"));
  if (name === undefined) redirect(outcomePath(publisherPath, { ok: false, code: "INVALID_NAME" }));
  const platform = formData.get("platform");
  if (!isPlatform(platform)) redirect(outcomePath(publisherPath, { ok: false, code: "INVALID_PLATFORM" }));
  const outcome = await runBackendAction(() => createApp(token, publisherId, { name, platform }), "appCreated");
  redirect(outcomePath(publisherPath, outcome));
}
