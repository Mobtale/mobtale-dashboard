"use server";

import { redirect } from "next/navigation";
import { isConfirmed } from "@/lib/actions/is-confirmed";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { setDashboardPayoutProfile } from "@/lib/api/set-dashboard-payout-profile";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { readPayoutProfile } from "@/lib/payouts/read-payout-profile";

const profilePath = "/publisher/earnings?tab=profile";

// The numbers go to the API and nowhere else: never into a URL, a log or back to the page.
export async function setOwnPayoutProfileFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/publisher/earnings");
  const read = readPayoutProfile(formData);
  if (!read.ok) redirect(outcomePath(profilePath, { ok: false, code: read.code }));
  if (!isConfirmed(formData)) redirect(outcomePath(profilePath, { ok: false, code: "NOT_CONFIRMED" }));
  const outcome = await runBackendAction(() => setDashboardPayoutProfile(token, read.request), "payoutProfileSaved");
  redirect(
    outcomePath(
      profilePath,
      outcome.ok || outcome.code !== "MALFORMED_RESPONSE" ? outcome : { ok: false, code: "PAYOUT_PROFILE_OFF" },
    ),
  );
}
