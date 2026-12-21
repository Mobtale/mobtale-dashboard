import { expect, it } from "vitest";
import { readText } from "./read-text";

it.each([
  ["  hi  ", 5, "hi"],
  ["   ", 5, undefined],
  ["toolong", 5, undefined],
  [null, 5, undefined],
])("%j (max %d) → %j", (value, max, expected) => {
  expect(readText(value, max)).toBe(expected);
});
