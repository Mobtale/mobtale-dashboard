import { expect, it } from "vitest";
import { readPayoutCursor } from "./read-payout-cursor";

it.each([
  [undefined, undefined],
  ["MjAyNi0xMi0xOFQxMDowMDowMFp8cGF5XzE", "MjAyNi0xMi0xOFQxMDowMDowMFp8cGF5XzE"],
  [["a", "b"], undefined],
  ["", undefined],
  ["has space", undefined],
  ["x".repeat(257), undefined],
])("%j → %j", (value, expected) => {
  expect(readPayoutCursor(value)).toBe(expected);
});
