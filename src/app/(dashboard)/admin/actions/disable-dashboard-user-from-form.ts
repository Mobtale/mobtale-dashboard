"use server";

import { redirect } from "next/navigation";
import { isConfirmed } from "@/lib/actions/is-confirmed";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { disableDashboardUser } from "@/lib/api/disable-dashboard-user";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { isTenantId } from "@/lib/tenants/is-tenant-id";

export async function disableDashboardUserFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin/users");
  const userId = formData.get("userId");
  if (!isTenantId(userId)) redirect(outcomePath("/admin/users", { ok: false, code: "INVALID_REQUEST" }));
  if (!isConfirmed(formData)) redirect(outcomePath("/admin/users", { ok: false, code: "NOT_CONFIRMED" }));
  const outcome = await runBackendAction(() => disableDashboardUser(token, userId), "userDisabled");
  redirect(outcomePath("/admin/users", outcome));
}
