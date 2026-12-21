"use server";

import { revalidatePath } from "next/cache";
import { noticeForApiError } from "@/lib/actions/notice-for-api-error";
import { noticeForErrorCode } from "@/lib/actions/notice-for-error-code";
import type { SecretOnceState } from "@/lib/actions/secret-once-state";
import { ApiError } from "@/lib/api/api-error";
import { inviteTeammate } from "@/lib/api/invite-teammate";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { formatDateTime } from "@/lib/format/format-date-time";
import { readText } from "@/lib/notices/read-text";
import { roleBasePath } from "@/lib/roles/role-base-path";
import { isTeamRole } from "@/lib/team/is-team-role";

// Returns the invite code to the page that asked, once; it is never logged or put in a URL.
export async function inviteTeammateFromForm(_previous: SecretOnceState, formData: FormData): Promise<SecretOnceState> {
  const { actor, token } = await requireSignedInActor();
  const teamPath = `${roleBasePath(actor.role)}/team`;
  requirePathAccess(actor.role, teamPath);
  const name = readText(formData.get("name"), 100);
  if (name === undefined) return { status: "failed", notice: noticeForErrorCode("INVALID_USER_NAME") };
  const email = readText(formData.get("email"), 254);
  if (email === undefined) return { status: "failed", notice: noticeForErrorCode("INVALID_EMAIL") };
  const teamRole = formData.get("teamRole");
  if (!isTeamRole(teamRole)) return { status: "failed", notice: noticeForErrorCode("INVALID_ROLE") };
  try {
    const issued = await inviteTeammate(token, name, email, teamRole);
    revalidatePath(teamPath);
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
