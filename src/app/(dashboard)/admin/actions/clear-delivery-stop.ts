"use server";

import { redirect } from "next/navigation";
import { isConfirmed } from "@/lib/actions/is-confirmed";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { clearEmergencyStop } from "@/lib/api/clear-emergency-stop";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";

export async function clearDeliveryStop(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin");
  if (!isConfirmed(formData)) redirect(outcomePath("/admin", { ok: false, code: "NOT_CONFIRMED" }));
  const outcome = await runBackendAction(() => clearEmergencyStop(token), "cleared");
  redirect(outcomePath("/admin", outcome));
}
