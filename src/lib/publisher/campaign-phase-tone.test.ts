import { expect, it } from "vitest";
import { campaignPhaseTone } from "./campaign-phase-tone";

it.each([
  ["running", "good"],
  ["upcoming", "warn"],
  ["paused", "bad"],
  ["ended", "neutral"],
] as const)("%s shows as %s", (phase, tone) => {
  expect(campaignPhaseTone(phase)).toBe(tone);
});
