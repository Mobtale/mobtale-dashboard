"use server";

import { revalidatePath } from "next/cache";
import { noticeForApiError } from "@/lib/actions/notice-for-api-error";
import { noticeForErrorCode } from "@/lib/actions/notice-for-error-code";
import type { SecretOnceState } from "@/lib/actions/secret-once-state";
import { ApiError } from "@/lib/api/api-error";
import { createDashboardUser } from "@/lib/api/create-dashboard-user";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { dashboardRoleLabels } from "@/lib/users/dashboard-role-labels";
import { readCreateUserForm } from "@/lib/users/read-create-user-form";

// Returns the new user's token to the page that asked, once; it is never logged or put in a URL.
export async function createDashboardUserFromForm(
  _previous: SecretOnceState,
  formData: FormData,
): Promise<SecretOnceState> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin/users");
  const check = readCreateUserForm(formData);
  if (!check.ok) return { status: "failed", notice: noticeForErrorCode(check.code) };
  try {
    const issued = await createDashboardUser(token, check.request);
    revalidatePath("/admin/users");
    return {
      status: "shown",
      secret: issued.token,
      summary: `Sign-in token for ${issued.user.name} (${dashboardRoleLabels[issued.user.role]})`,
    };
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return { status: "failed", notice: noticeForApiError(error) };
  }
}
