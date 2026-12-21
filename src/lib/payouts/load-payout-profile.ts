import { ApiError } from "../api/api-error";
import { isRouteMissing } from "../api/is-route-missing";
import type { MaskedPayoutProfile } from "../api/types/masked-payout-profile";
import type { PayoutProfileLoad } from "./payout-profile-load";

export async function loadPayoutProfile(fetchProfile: () => Promise<MaskedPayoutProfile>): Promise<PayoutProfileLoad> {
  try {
    return { state: "set", profile: await fetchProfile() };
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 404) throw error;
    return isRouteMissing(error) ? { state: "off" } : { state: "none" };
  }
}
