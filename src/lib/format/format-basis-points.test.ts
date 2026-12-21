import { expect, it } from "vitest";
import { formatBasisPoints } from "./format-basis-points";

it.each([
  [267, "2.67%"],
  [10000, "100.00%"],
  [0, "0.00%"],
  [undefined, "—"],
])("formatBasisPoints(%s) = %s", (basisPoints, expected) => {
  expect(formatBasisPoints(basisPoints)).toBe(expected);
});
