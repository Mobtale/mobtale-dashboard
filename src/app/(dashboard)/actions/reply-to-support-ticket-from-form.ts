"use server";

import { redirect } from "next/navigation";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { replyToSupportTicket } from "@/lib/api/reply-to-support-ticket";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { readText } from "@/lib/notices/read-text";
import { roleBasePath } from "@/lib/roles/role-base-path";
import { isTenantId } from "@/lib/tenants/is-tenant-id";

export async function replyToSupportTicketFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  const supportPath = `${roleBasePath(actor.role)}/support`;
  const ticketId = formData.get("ticketId");
  if (!isTenantId(ticketId)) redirect(supportPath);
  const ticketPath = `${supportPath}/${encodeURIComponent(ticketId)}`;
  const body = readText(formData.get("body"), 5000);
  if (body === undefined) redirect(outcomePath(ticketPath, { ok: false, code: "INVALID_MESSAGE" }));
  const outcome = await runBackendAction(() => replyToSupportTicket(token, ticketId, body), "ticketReplied");
  redirect(outcomePath(ticketPath, outcome));
}
