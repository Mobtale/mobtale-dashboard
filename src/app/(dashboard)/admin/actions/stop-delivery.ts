"use server";

import { redirect } from "next/navigation";
import { isConfirmed } from "@/lib/actions/is-confirmed";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { emergencyStopReasonMaxLength } from "@/lib/api/emergency-stop-reason-max-length";
import { startEmergencyStop } from "@/lib/api/start-emergency-stop";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";

export async function stopDelivery(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin");
  const reason = String(formData.get("reason") ?? "").trim();
  if (!isConfirmed(formData)) redirect(outcomePath("/admin", { ok: false, code: "NOT_CONFIRMED" }));
  if (reason.length === 0 || reason.length > emergencyStopReasonMaxLength) {
    redirect(outcomePath("/admin", { ok: false, code: "INVALID_REASON" }));
  }
  const outcome = await runBackendAction(() => startEmergencyStop(token, { reason }), "stopped");
  redirect(outcomePath("/admin", outcome));
}
