import { expect, it } from "vitest";
import { isCampaignAction } from "./is-campaign-action";

it.each([
  ["approve", true],
  ["pause", true],
  ["resume", true],
  ["end", true],
  ["fund", false],
  ["", false],
  [null, false],
  [3, false],
])("%j → %s", (value, expected) => {
  expect(isCampaignAction(value)).toBe(expected);
});
