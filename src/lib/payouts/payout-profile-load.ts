import type { MaskedPayoutProfile } from "../api/types/masked-payout-profile";

// "off" when the API serves no payout details at all, "none" before an owner adds them.
export type PayoutProfileLoad = { state: "off" } | { state: "none" } | { state: "set"; profile: MaskedPayoutProfile };
