"use server";

import { redirect } from "next/navigation";
import { isConfirmed } from "@/lib/actions/is-confirmed";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { disableTeammate } from "@/lib/api/disable-teammate";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { roleBasePath } from "@/lib/roles/role-base-path";
import { isTenantId } from "@/lib/tenants/is-tenant-id";

export async function disableTeammateFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  const teamPath = `${roleBasePath(actor.role)}/team`;
  requirePathAccess(actor.role, teamPath);
  const userId = formData.get("userId");
  if (!isTenantId(userId)) redirect(outcomePath(teamPath, { ok: false, code: "INVALID_REQUEST" }));
  if (!isConfirmed(formData)) redirect(outcomePath(teamPath, { ok: false, code: "NOT_CONFIRMED" }));
  const outcome = await runBackendAction(() => disableTeammate(token, userId), "teammateDisabled");
  redirect(outcomePath(teamPath, outcome));
}
