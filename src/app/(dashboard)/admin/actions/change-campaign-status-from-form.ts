"use server";

import { redirect } from "next/navigation";
import type { ActionDone } from "@/lib/actions/action-done";
import { isConfirmed } from "@/lib/actions/is-confirmed";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { changeCampaignStatus } from "@/lib/api/change-campaign-status";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import type { CampaignAction } from "@/lib/campaigns/campaign-action";
import { isCampaignAction } from "@/lib/campaigns/is-campaign-action";
import { isCampaignId } from "@/lib/campaigns/is-campaign-id";

const doneByAction: Record<CampaignAction, ActionDone> = {
  approve: "approved",
  pause: "paused",
  resume: "resumed",
  end: "ended",
};

export async function changeCampaignStatusFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin");
  const campaignId = formData.get("campaignId");
  const action = formData.get("action");
  if (!isCampaignId(campaignId)) redirect("/admin/campaigns");
  const campaignPath = `/admin/campaigns/${campaignId}`;
  if (!isCampaignAction(action)) redirect(outcomePath(campaignPath, { ok: false, code: "INVALID_REQUEST" }));
  if (!isConfirmed(formData)) redirect(outcomePath(campaignPath, { ok: false, code: "NOT_CONFIRMED" }));
  const outcome = await runBackendAction(() => changeCampaignStatus(token, campaignId, action), doneByAction[action]);
  redirect(outcomePath(campaignPath, outcome));
}
