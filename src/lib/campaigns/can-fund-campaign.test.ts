import { expect, it } from "vitest";
import { canFundCampaign } from "./can-fund-campaign";

it.each([
  ["draft", true],
  ["active", true],
  ["paused", true],
  ["ended", false],
] as const)("%s → %s", (status, expected) => {
  expect(canFundCampaign(status)).toBe(expected);
});
