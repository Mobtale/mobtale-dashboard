import { backendGet } from "./backend-get";
import type { MaskedPayoutProfile } from "./types/masked-payout-profile";

export function getDashboardPayoutProfile(token: string): Promise<MaskedPayoutProfile> {
  return backendGet<MaskedPayoutProfile>("/v1/dashboard/payout-profile", token);
}
