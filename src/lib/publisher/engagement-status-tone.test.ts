import { expect, it } from "vitest";
import { engagementStatusTone } from "./engagement-status-tone";

it.each([
  ["started", "warn"],
  ["verified", "good"],
  ["rejected", "bad"],
  ["reversed", "bad"],
] as const)("%s shows as %s", (status, tone) => {
  expect(engagementStatusTone(status)).toBe(tone);
});
