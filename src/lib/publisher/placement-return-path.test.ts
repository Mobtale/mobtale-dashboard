import { expect, it } from "vitest";
import { placementReturnPath } from "./placement-return-path";

it.each([
  ["placements", "/publisher/apps?tab=placements"],
  [null, "/publisher/apps/app_1"],
  ["https://evil.example", "/publisher/apps/app_1"],
])("%s → %s", (from, expected) => {
  expect(placementReturnPath("app_1", from)).toBe(expected);
});
