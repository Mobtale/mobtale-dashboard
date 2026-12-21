"use server";

import { redirect } from "next/navigation";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { setTeammateRole } from "@/lib/api/set-teammate-role";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { roleBasePath } from "@/lib/roles/role-base-path";
import { isTeamRole } from "@/lib/team/is-team-role";
import { isTenantId } from "@/lib/tenants/is-tenant-id";

export async function setTeammateRoleFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  const teamPath = `${roleBasePath(actor.role)}/team`;
  requirePathAccess(actor.role, teamPath);
  const userId = formData.get("userId");
  const teamRole = formData.get("teamRole");
  if (!isTenantId(userId) || !isTeamRole(teamRole))
    redirect(outcomePath(teamPath, { ok: false, code: "INVALID_ROLE" }));
  const outcome = await runBackendAction(() => setTeammateRole(token, userId, teamRole), "teamRoleSet");
  redirect(outcomePath(teamPath, outcome));
}
