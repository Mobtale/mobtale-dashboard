"use server";

import { redirect } from "next/navigation";
import { isConfirmed } from "@/lib/actions/is-confirmed";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { postAnnouncement } from "@/lib/api/post-announcement";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { isAnnouncementAudience } from "@/lib/notices/is-announcement-audience";
import { readText } from "@/lib/notices/read-text";

const announcementsPath = "/admin/notifications?tab=announcements";

export async function postAnnouncementFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin/notifications");
  const audience = formData.get("audience");
  const title = readText(formData.get("title"), 120);
  const body = readText(formData.get("body"), 4000);
  if (!isAnnouncementAudience(audience) || title === undefined || body === undefined) {
    redirect(outcomePath(announcementsPath, { ok: false, code: "INVALID_ANNOUNCEMENT" }));
  }
  if (!isConfirmed(formData)) redirect(outcomePath(announcementsPath, { ok: false, code: "NOT_CONFIRMED" }));
  const outcome = await runBackendAction(
    () => postAnnouncement(token, { audience, title, body }),
    "announcementPosted",
  );
  redirect(outcomePath(announcementsPath, outcome));
}
