"use server";

import { redirect } from "next/navigation";
import { isConfirmed } from "@/lib/actions/is-confirmed";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { revokeDashboardApiCredential } from "@/lib/api/revoke-dashboard-api-credential";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { isTenantId } from "@/lib/tenants/is-tenant-id";

export async function revokeOwnApiCredentialFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/publisher/apps");
  const appId = formData.get("appId");
  if (!isTenantId(appId)) redirect("/publisher/apps");
  const appPath = `/publisher/apps/${appId}`;
  const credentialId = formData.get("credentialId");
  if (!isTenantId(credentialId)) redirect(outcomePath(appPath, { ok: false, code: "INVALID_REQUEST" }));
  if (!isConfirmed(formData)) redirect(outcomePath(appPath, { ok: false, code: "NOT_CONFIRMED" }));
  const outcome = await runBackendAction(() => revokeDashboardApiCredential(token, credentialId), "keyRevoked");
  redirect(outcomePath(appPath, outcome));
}
