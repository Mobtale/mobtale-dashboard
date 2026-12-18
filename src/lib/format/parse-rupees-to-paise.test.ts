import { expect, it } from "vitest";
import { parseRupeesToPaise } from "./parse-rupees-to-paise";

it.each([
  ["500", 50000],
  ["500.5", 50050],
  ["0.29", 29],
  ["1,00,000", 10000000],
  [" 12.34 ", 1234],
  ["0", undefined],
  ["0.00", undefined],
  ["12.345", undefined],
  ["-5", undefined],
  ["1e3", undefined],
  ["", undefined],
  ["abc", undefined],
  ["123456789012", undefined],
])("%j → %s", (input, expected) => {
  expect(parseRupeesToPaise(input)).toBe(expected);
});
