import { expect, it } from "vitest";
import { dateInZone } from "./date-in-zone";

it("gives the date in the zone, not in UTC", () => {
  const lateEveningUtc = new Date("2026-12-18T19:30:00Z");
  expect(dateInZone(lateEveningUtc, "Asia/Kolkata")).toBe("2026-12-19");
  expect(dateInZone(lateEveningUtc, "UTC")).toBe("2026-12-18");
});
