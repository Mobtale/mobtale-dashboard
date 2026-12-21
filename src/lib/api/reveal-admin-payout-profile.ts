import { backendPost } from "./backend-post";
import type { RevealedPayoutProfile } from "./types/revealed-payout-profile";

export function revealAdminPayoutProfile(token: string, publisherId: string): Promise<RevealedPayoutProfile> {
  return backendPost<RevealedPayoutProfile>(
    `/v1/admin/publishers/${encodeURIComponent(publisherId)}/payout-profile/reveal`,
    token,
  );
}
