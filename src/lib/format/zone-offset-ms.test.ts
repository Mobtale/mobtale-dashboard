import { expect, it } from "vitest";
import { zoneOffsetMs } from "./zone-offset-ms";

it.each([
  ["Asia/Kolkata", Date.UTC(2026, 11, 18, 0, 0), 330 * 60 * 1000],
  ["UTC", Date.UTC(2026, 11, 18, 0, 0), 0],
  ["America/New_York", Date.UTC(2026, 6, 1, 12, 0), -4 * 60 * 60 * 1000],
  ["America/New_York", Date.UTC(2026, 11, 1, 12, 0), -5 * 60 * 60 * 1000],
])("%s at %d → %d", (timeZone, instant, expected) => {
  expect(zoneOffsetMs(instant, timeZone)).toBe(expected);
});
