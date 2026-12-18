"use server";

import { redirect } from "next/navigation";
import { isConfirmed } from "@/lib/actions/is-confirmed";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { fundCampaign } from "@/lib/api/fund-campaign";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { isCampaignId } from "@/lib/campaigns/is-campaign-id";
import { isIdempotencyKey } from "@/lib/campaigns/is-idempotency-key";
import { parseRupeesToPaise } from "@/lib/format/parse-rupees-to-paise";

export async function fundCampaignFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin");
  const campaignId = formData.get("campaignId");
  const idempotencyKey = formData.get("idempotencyKey");
  if (!isCampaignId(campaignId)) redirect("/admin/campaigns");
  const campaignPath = `/admin/campaigns/${campaignId}`;
  if (!isIdempotencyKey(idempotencyKey)) redirect(outcomePath(campaignPath, { ok: false, code: "INVALID_REQUEST" }));
  if (!isConfirmed(formData)) redirect(outcomePath(campaignPath, { ok: false, code: "NOT_CONFIRMED" }));
  const amountPaise = parseRupeesToPaise(String(formData.get("amountRupees") ?? ""));
  if (amountPaise === undefined) redirect(outcomePath(campaignPath, { ok: false, code: "INVALID_AMOUNT" }));
  const outcome = await runBackendAction(
    () => fundCampaign(token, campaignId, { amountPaise, idempotencyKey }),
    "funded",
  );
  redirect(outcomePath(campaignPath, outcome));
}
