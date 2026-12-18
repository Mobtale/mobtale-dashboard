import { expect, it } from "vitest";
import { isDateString } from "./is-date-string";

it.each([
  ["2026-12-19", true],
  ["2028-02-29", true],
  ["2026-02-30", false],
  ["2026-13-01", false],
  ["19-12-2026", false],
  ["2026-12-19T00:00", false],
  ["", false],
  [undefined, false],
])("%j is a date: %s", (value, expected) => {
  expect(isDateString(value)).toBe(expected);
});
