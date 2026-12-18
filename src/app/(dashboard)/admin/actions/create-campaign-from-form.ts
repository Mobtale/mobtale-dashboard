"use server";

import { redirect } from "next/navigation";
import type { FormState } from "@/lib/actions/form-state";
import { noticeForApiError } from "@/lib/actions/notice-for-api-error";
import { noticeForErrorCode } from "@/lib/actions/notice-for-error-code";
import { outcomePath } from "@/lib/actions/outcome-path";
import { readFormValues } from "@/lib/actions/read-form-values";
import { ApiError } from "@/lib/api/api-error";
import { createCampaign } from "@/lib/api/create-campaign";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { readCreateCampaignForm } from "@/lib/campaigns/read-create-campaign-form";
import { displayTimeZone } from "@/lib/format/display-time-zone";

// On failure the form comes back with what was typed, so nothing has to be entered twice.
export async function createCampaignFromForm(_previous: FormState, formData: FormData): Promise<FormState> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin/campaigns");
  const values = readFormValues(formData);
  const check = readCreateCampaignForm(formData, displayTimeZone);
  if (!check.ok) return { notice: noticeForErrorCode(check.code), values };
  let campaignId: string;
  try {
    campaignId = (await createCampaign(token, check.request)).campaignId;
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return { notice: noticeForApiError(error), values };
  }
  redirect(outcomePath(`/admin/campaigns/${encodeURIComponent(campaignId)}`, { ok: true, done: "campaignCreated" }));
}
