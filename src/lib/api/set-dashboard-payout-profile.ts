import { backendPut } from "./backend-put";
import type { MaskedPayoutProfile } from "./types/masked-payout-profile";
import type { SetPayoutProfileRequest } from "./types/set-payout-profile-request";

export function setDashboardPayoutProfile(
  token: string,
  request: SetPayoutProfileRequest,
): Promise<MaskedPayoutProfile> {
  return backendPut<MaskedPayoutProfile>("/v1/dashboard/payout-profile", token, request);
}
