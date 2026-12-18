import { expect, it } from "vitest";
import { parseWholeNumber } from "./parse-whole-number";

it.each([
  ["5", 5],
  [" 480 ", 480],
  ["0", undefined],
  ["-1", undefined],
  ["1.5", undefined],
  ["1e3", undefined],
  ["", undefined],
  ["1234567890123", undefined],
])("%j → %j", (text, expected) => {
  expect(parseWholeNumber(text)).toBe(expected);
});
