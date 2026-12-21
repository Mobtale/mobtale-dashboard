import { expect, it } from "vitest";
import { redemptionStatusTone } from "./redemption-status-tone";

it.each([
  ["confirmed", "good"],
  ["reserved", "warn"],
  ["cancelled", "neutral"],
  ["expired", "bad"],
] as const)("%s shows as %s", (status, tone) => {
  expect(redemptionStatusTone(status)).toBe(tone);
});
