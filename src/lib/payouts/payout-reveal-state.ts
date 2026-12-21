import type { ActionNotice } from "../actions/action-notice";
import type { RevealedPayoutProfile } from "../api/types/revealed-payout-profile";

// The full details live only in this state on the page that asked; never in a URL.
export type PayoutRevealState =
  { status: "idle" } | { status: "shown"; profile: RevealedPayoutProfile } | { status: "failed"; notice: ActionNotice };
