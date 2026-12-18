import { expect, it } from "vitest";
import { zonedLocalToIso } from "./zoned-local-to-iso";

it.each([
  ["2026-12-20T10:00", "Asia/Kolkata", "2026-12-20T04:30:00.000Z"],
  ["2026-12-20T00:15", "Asia/Kolkata", "2026-12-19T18:45:00.000Z"],
  ["2026-12-20T10:00", "UTC", "2026-12-20T10:00:00.000Z"],
  ["2026-07-01T09:00", "America/New_York", "2026-07-01T13:00:00.000Z"],
  ["2026-03-08T02:30", "America/New_York", undefined],
  ["2026-02-30T10:00", "Asia/Kolkata", undefined],
  ["2026-12-20T24:00", "Asia/Kolkata", undefined],
  ["2026-12-20 10:00", "Asia/Kolkata", undefined],
  ["", "Asia/Kolkata", undefined],
])("%s in %s → %s", (value, timeZone, expected) => {
  expect(zonedLocalToIso(value, timeZone)).toBe(expected);
});
