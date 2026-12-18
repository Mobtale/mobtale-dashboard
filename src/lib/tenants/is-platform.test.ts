import { expect, it } from "vitest";
import { isPlatform } from "./is-platform";

it.each([
  ["android", true],
  ["ios", true],
  ["web", true],
  ["Android", false],
  ["", false],
  [null, false],
])("%j → %s", (value, expected) => {
  expect(isPlatform(value)).toBe(expected);
});
