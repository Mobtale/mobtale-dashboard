"use server";

import { redirect } from "next/navigation";
import { outcomePath } from "@/lib/actions/outcome-path";
import { ApiError } from "@/lib/api/api-error";
import { openSupportTicket } from "@/lib/api/open-support-ticket";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { readText } from "@/lib/notices/read-text";
import { roleBasePath } from "@/lib/roles/role-base-path";
import { isSupportTopic } from "@/lib/support/is-support-topic";

// Opens the ticket and goes to it.
export async function openSupportTicketFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  const supportPath = `${roleBasePath(actor.role)}/support`;
  const subject = readText(formData.get("subject"), 150);
  const body = readText(formData.get("body"), 5000);
  const topic = formData.get("topic");
  if (subject === undefined || body === undefined || !isSupportTopic(topic)) {
    redirect(outcomePath(supportPath, { ok: false, code: "INVALID_TICKET" }));
  }
  let ticketId: string;
  try {
    ticketId = (await openSupportTicket(token, { subject, topic, body })).ticketId;
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    redirect(
      outcomePath(
        supportPath,
        error.requestId ? { ok: false, code: error.code, requestId: error.requestId } : { ok: false, code: error.code },
      ),
    );
  }
  redirect(outcomePath(`${supportPath}/${encodeURIComponent(ticketId)}`, { ok: true, done: "ticketOpened" }));
}
