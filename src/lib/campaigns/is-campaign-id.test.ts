import { expect, it } from "vitest";
import { isCampaignId } from "./is-campaign-id";

it.each([
  ["cmp_01HABC", true],
  ["a-b_c", true],
  ["", false],
  ["../admin", false],
  ["cmp?x=1", false],
  ["x".repeat(129), false],
  [null, false],
])("%j → %s", (value, expected) => {
  expect(isCampaignId(value)).toBe(expected);
});
