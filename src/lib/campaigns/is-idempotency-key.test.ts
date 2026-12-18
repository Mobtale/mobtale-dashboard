import { expect, it } from "vitest";
import { isIdempotencyKey } from "./is-idempotency-key";

it.each([
  ["dash_fund_3b1f2c", true],
  ["", false],
  ["x".repeat(129), false],
  ["has space", false],
  [undefined, false],
])("%j → %s", (value, expected) => {
  expect(isIdempotencyKey(value)).toBe(expected);
});
