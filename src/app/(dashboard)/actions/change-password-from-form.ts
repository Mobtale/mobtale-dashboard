"use server";

import { redirect } from "next/navigation";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { changePassword } from "@/lib/api/change-password";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { roleBasePath } from "@/lib/roles/role-base-path";

export async function changePasswordFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  const accountPath = `${roleBasePath(actor.role)}/account`;
  const current = String(formData.get("currentPassword") ?? "");
  const next = String(formData.get("newPassword") ?? "");
  if (next !== String(formData.get("confirmPassword") ?? "")) {
    redirect(outcomePath(accountPath, { ok: false, code: "PASSWORDS_DIFFER" }));
  }
  if ([...next].length < 10 || [...next].length > 128) {
    redirect(outcomePath(accountPath, { ok: false, code: "INVALID_PASSWORD" }));
  }
  const outcome = await runBackendAction(() => changePassword(token, current, next), "passwordChanged");
  redirect(outcomePath(accountPath, outcome));
}
