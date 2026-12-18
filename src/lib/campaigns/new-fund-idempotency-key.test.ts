import { expect, it } from "vitest";
import { isIdempotencyKey } from "./is-idempotency-key";
import { newFundIdempotencyKey } from "./new-fund-idempotency-key";

it("prefixes the random id", () => {
  expect(newFundIdempotencyKey(() => "abc-123")).toBe("dash_fund_abc-123");
});

it("makes keys the fund form accepts, different every time", () => {
  const first = newFundIdempotencyKey();
  expect(isIdempotencyKey(first)).toBe(true);
  expect(newFundIdempotencyKey()).not.toBe(first);
});
