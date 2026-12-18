import { expect, it } from "vitest";
import { readTenantName } from "./read-tenant-name";

it.each([
  ["  Acme Foods ", "Acme Foods"],
  ["", undefined],
  ["   ", undefined],
  ["a".repeat(120), "a".repeat(120)],
  ["a".repeat(121), undefined],
  [null, undefined],
])("%j → %j", (value, expected) => {
  expect(readTenantName(value)).toBe(expected);
});

it("rejects a file", () => {
  expect(readTenantName(new File(["x"], "x.txt"))).toBeUndefined();
});
