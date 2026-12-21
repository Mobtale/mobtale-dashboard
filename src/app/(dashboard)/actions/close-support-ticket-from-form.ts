"use server";

import { redirect } from "next/navigation";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { closeSupportTicket } from "@/lib/api/close-support-ticket";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { roleBasePath } from "@/lib/roles/role-base-path";
import { isTenantId } from "@/lib/tenants/is-tenant-id";

export async function closeSupportTicketFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  const supportPath = `${roleBasePath(actor.role)}/support`;
  const ticketId = formData.get("ticketId");
  if (!isTenantId(ticketId)) redirect(supportPath);
  const outcome = await runBackendAction(() => closeSupportTicket(token, ticketId), "ticketClosed");
  redirect(outcomePath(`${supportPath}/${encodeURIComponent(ticketId)}`, outcome));
}
