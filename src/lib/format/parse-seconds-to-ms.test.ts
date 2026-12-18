import { expect, it } from "vitest";
import { parseSecondsToMs } from "./parse-seconds-to-ms";

it.each([
  ["30", 30000],
  ["12.5", 12500],
  ["0.001", 1],
  ["0", undefined],
  ["1.2345", undefined],
  ["abc", undefined],
  ["", undefined],
])("%j → %j", (text, expected) => {
  expect(parseSecondsToMs(text)).toBe(expected);
});
