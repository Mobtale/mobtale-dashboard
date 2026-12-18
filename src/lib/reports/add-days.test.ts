import { expect, it } from "vitest";
import { addDays } from "./add-days";

it.each([
  ["2026-12-19", -6, "2026-12-13"],
  ["2026-03-01", -1, "2026-02-28"],
  ["2026-12-31", 1, "2027-01-01"],
  ["2026-12-19", 0, "2026-12-19"],
])("%s moved by %i is %s", (date, days, expected) => {
  expect(addDays(date, days)).toBe(expected);
});
