"use server";

import { revalidatePath } from "next/cache";
import { noticeForApiError } from "@/lib/actions/notice-for-api-error";
import { noticeForErrorCode } from "@/lib/actions/notice-for-error-code";
import type { SecretOnceState } from "@/lib/actions/secret-once-state";
import { ApiError } from "@/lib/api/api-error";
import { reinviteTeammate } from "@/lib/api/reinvite-teammate";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { formatDateTime } from "@/lib/format/format-date-time";
import { roleBasePath } from "@/lib/roles/role-base-path";
import { isTenantId } from "@/lib/tenants/is-tenant-id";

// A new code for someone who hasn't set a password; the old one stops working.
export async function reinviteTeammateFromForm(
  _previous: SecretOnceState,
  formData: FormData,
): Promise<SecretOnceState> {
  const { actor, token } = await requireSignedInActor();
  const teamPath = `${roleBasePath(actor.role)}/team`;
  requirePathAccess(actor.role, teamPath);
  const userId = formData.get("userId");
  if (!isTenantId(userId)) return { status: "failed", notice: noticeForErrorCode("INVALID_REQUEST") };
  try {
    const issued = await reinviteTeammate(token, userId);
    revalidatePath(teamPath);
    return {
      status: "shown",
      secret: issued.inviteCode,
      summary: `New invite code for ${issued.user.email ?? issued.user.name}, usable once until ${formatDateTime(issued.expiresAt)}. The old code no longer works`,
    };
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return { status: "failed", notice: noticeForApiError(error) };
  }
}
