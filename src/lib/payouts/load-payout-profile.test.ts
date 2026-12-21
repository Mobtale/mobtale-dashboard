import { expect, it } from "vitest";
import { ApiError } from "../api/api-error";
import type { MaskedPayoutProfile } from "../api/types/masked-payout-profile";
import { loadPayoutProfile } from "./load-payout-profile";

const profile = { publisherId: "pub_1", accountNumberLast4: "6789" } as MaskedPayoutProfile;

it("tells a saved profile, none yet and payout details switched off apart", async () => {
  await expect(loadPayoutProfile(async () => profile)).resolves.toEqual({ state: "set", profile });
  await expect(
    loadPayoutProfile(async () => {
      throw new ApiError("NOT_FOUND", "no payout details have been added", 404);
    }),
  ).resolves.toEqual({ state: "none" });
  await expect(
    loadPayoutProfile(async () => {
      throw new ApiError("MALFORMED_RESPONSE", "not found", 404);
    }),
  ).resolves.toEqual({ state: "off" });
  await expect(
    loadPayoutProfile(async () => {
      throw new ApiError("INTERNAL", "unexpected error", 500);
    }),
  ).rejects.toThrow("unexpected error");
});
