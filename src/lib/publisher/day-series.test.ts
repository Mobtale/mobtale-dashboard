import { expect, it } from "vitest";
import { daySeries } from "./day-series";

it("fills the days that have no value with 0", () => {
  expect(daySeries("2026-12-30", "2027-01-01", [{ day: "2026-12-31", value: 4 }])).toEqual([
    { day: "2026-12-30", value: 0 },
    { day: "2026-12-31", value: 4 },
    { day: "2027-01-01", value: 0 },
  ]);
});

it("is empty when the range runs backwards", () => {
  expect(daySeries("2026-12-02", "2026-12-01", [])).toEqual([]);
});
