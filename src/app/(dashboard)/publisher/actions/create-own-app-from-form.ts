"use server";

import { redirect } from "next/navigation";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { createDashboardApp } from "@/lib/api/create-dashboard-app";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { isPlatform } from "@/lib/tenants/is-platform";
import { readTenantName } from "@/lib/tenants/read-tenant-name";

const appsPath = "/publisher/apps";

export async function createOwnAppFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, appsPath);
  const name = readTenantName(formData.get("name"));
  if (name === undefined) redirect(outcomePath(appsPath, { ok: false, code: "INVALID_NAME" }));
  const platform = formData.get("platform");
  if (!isPlatform(platform)) redirect(outcomePath(appsPath, { ok: false, code: "INVALID_PLATFORM" }));
  const outcome = await runBackendAction(() => createDashboardApp(token, { name, platform }), "appCreated");
  redirect(outcomePath(appsPath, outcome));
}
