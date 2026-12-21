import { expect, it } from "vitest";
import { ratioOf } from "./ratio-of";

it.each([
  [16, 10, "1.6"],
  [2, 2, "1.0"],
  [3, 0, "—"],
])("ratioOf(%d, %d) = %s", (part, whole, expected) => {
  expect(ratioOf(part, whole)).toBe(expected);
});
