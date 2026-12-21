"use client";

import { useActionState } from "react";
import { revealPayoutProfileFromForm } from "@/app/(dashboard)/admin/actions/reveal-payout-profile-from-form";
import type { PayoutRevealState } from "@/lib/payouts/payout-reveal-state";
import { ActionNoticeBanner } from "./action-notice-banner";
import { ConfirmField } from "./confirm-field";
import { DetailRows } from "./detail-rows";

const idle: PayoutRevealState = { status: "idle" };

export function RevealPayoutProfileForm({ publisherId }: { publisherId: string }) {
  const [state, formAction, pending] = useActionState(revealPayoutProfileFromForm, idle);
  return (
    <form action={formAction} className="card form">
      <h2>Show full details</h2>
      <p className="label">For making the bank transfer. Each time you open them is recorded in the audit log.</p>
      <input type="hidden" name="publisherId" value={publisherId} />
      <ConfirmField text="I need these details to pay this publisher." />
      <button type="submit" disabled={pending}>
        Show full details
      </button>
      {state.status === "failed" ? <ActionNoticeBanner notice={state.notice} /> : null}
      {state.status === "shown" ? (
        <div role="status" className="notice success form">
          <DetailRows
            rows={[
              ["Legal name", state.profile.accountHolderName],
              ["Registered address", state.profile.registeredAddress],
              ["Bank account", state.profile.accountNumber],
              ["IFSC", state.profile.ifsc],
              ["PAN", state.profile.pan],
              ["GSTIN", state.profile.gstin ?? "Not given"],
            ]}
          />
        </div>
      ) : null}
    </form>
  );
}
