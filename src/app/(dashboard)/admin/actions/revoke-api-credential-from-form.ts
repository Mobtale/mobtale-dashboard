"use server";

import { redirect } from "next/navigation";
import { isConfirmed } from "@/lib/actions/is-confirmed";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { revokeApiCredential } from "@/lib/api/revoke-api-credential";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { isTenantId } from "@/lib/tenants/is-tenant-id";

export async function revokeApiCredentialFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin/apps");
  const appId = formData.get("appId");
  if (!isTenantId(appId)) redirect("/admin/publishers");
  const appPath = `/admin/apps/${appId}`;
  const credentialId = formData.get("credentialId");
  if (!isTenantId(credentialId)) redirect(outcomePath(appPath, { ok: false, code: "INVALID_REQUEST" }));
  if (!isConfirmed(formData)) redirect(outcomePath(appPath, { ok: false, code: "NOT_CONFIRMED" }));
  const outcome = await runBackendAction(() => revokeApiCredential(token, credentialId), "keyRevoked");
  redirect(outcomePath(appPath, outcome));
}
