import { expect, it } from "vitest";
import { isBrandCategory } from "./is-brand-category";

it.each([
  ["gaming", true],
  ["other", true],
  ["betting", false],
  ["toString", false],
  [undefined, false],
])("%s → %s", (value, expected) => {
  expect(isBrandCategory(value)).toBe(expected);
});
