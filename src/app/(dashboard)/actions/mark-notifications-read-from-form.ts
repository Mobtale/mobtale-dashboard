"use server";

import { redirect } from "next/navigation";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { markNotificationsRead } from "@/lib/api/mark-notifications-read";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { roleBasePath } from "@/lib/roles/role-base-path";

export async function markNotificationsReadFromForm(): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  const outcome = await runBackendAction(() => markNotificationsRead(token), "notificationsRead");
  redirect(outcomePath(`${roleBasePath(actor.role)}/notifications`, outcome));
}
