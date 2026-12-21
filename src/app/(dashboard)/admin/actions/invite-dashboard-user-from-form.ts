"use server";

import { revalidatePath } from "next/cache";
import { noticeForApiError } from "@/lib/actions/notice-for-api-error";
import { noticeForErrorCode } from "@/lib/actions/notice-for-error-code";
import type { SecretOnceState } from "@/lib/actions/secret-once-state";
import { ApiError } from "@/lib/api/api-error";
import { createInvite } from "@/lib/api/create-invite";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { formatDateTime } from "@/lib/format/format-date-time";
import { readText } from "@/lib/notices/read-text";
import { readCreateUserForm } from "@/lib/users/read-create-user-form";

// Invites someone, usually a brand's or publisher's first owner, who then
// invites their own team. The code goes back to this page once.
export async function inviteDashboardUserFromForm(
  _previous: SecretOnceState,
  formData: FormData,
): Promise<SecretOnceState> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin/users");
  const check = readCreateUserForm(formData);
  if (!check.ok) return { status: "failed", notice: noticeForErrorCode(check.code) };
  const email = readText(formData.get("email"), 254);
  if (email === undefined) return { status: "failed", notice: noticeForErrorCode("INVALID_EMAIL") };
  try {
    const issued = await createInvite(token, { ...check.request, email });
    revalidatePath("/admin/users");
    return {
      status: "shown",
      secret: issued.inviteCode,
      summary: `Invite code for ${issued.user.email ?? email}, usable once until ${formatDateTime(issued.expiresAt)}. Send it to them yourself, with a link to the sign-in page`,
    };
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return { status: "failed", notice: noticeForApiError(error) };
  }
}
