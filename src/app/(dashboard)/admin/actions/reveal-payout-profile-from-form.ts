"use server";

import { isConfirmed } from "@/lib/actions/is-confirmed";
import { noticeForApiError } from "@/lib/actions/notice-for-api-error";
import { noticeForErrorCode } from "@/lib/actions/notice-for-error-code";
import { ApiError } from "@/lib/api/api-error";
import { revealAdminPayoutProfile } from "@/lib/api/reveal-admin-payout-profile";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import type { PayoutRevealState } from "@/lib/payouts/payout-reveal-state";
import { isTenantId } from "@/lib/tenants/is-tenant-id";

// The API's audit log records who opened the details; this only hands them to the page that asked.
export async function revealPayoutProfileFromForm(
  _previous: PayoutRevealState,
  formData: FormData,
): Promise<PayoutRevealState> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin/publishers");
  const publisherId = formData.get("publisherId");
  if (!isTenantId(publisherId)) return { status: "failed", notice: noticeForErrorCode("NOT_FOUND") };
  if (!isConfirmed(formData)) return { status: "failed", notice: noticeForErrorCode("NOT_CONFIRMED") };
  try {
    return { status: "shown", profile: await revealAdminPayoutProfile(token, publisherId) };
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return { status: "failed", notice: noticeForApiError(error) };
  }
}
