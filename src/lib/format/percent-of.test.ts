import { expect, it } from "vitest";
import { percentOf } from "./percent-of";

it.each([
  [72, 100, "72.0%"],
  [1, 3, "33.3%"],
  [5, 0, "—"],
])("percentOf(%d, %d) = %s", (part, whole, expected) => {
  expect(percentOf(part, whole)).toBe(expected);
});
