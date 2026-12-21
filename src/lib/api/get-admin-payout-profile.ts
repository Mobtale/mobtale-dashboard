import { backendGet } from "./backend-get";
import type { MaskedPayoutProfile } from "./types/masked-payout-profile";

export function getAdminPayoutProfile(token: string, publisherId: string): Promise<MaskedPayoutProfile> {
  return backendGet<MaskedPayoutProfile>(
    `/v1/admin/publishers/${encodeURIComponent(publisherId)}/payout-profile`,
    token,
  );
}
