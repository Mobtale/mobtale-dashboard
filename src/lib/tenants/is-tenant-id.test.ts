import { expect, it } from "vitest";
import { isTenantId } from "./is-tenant-id";

it.each([
  ["pub_01HX", true],
  ["app-1", true],
  ["", false],
  ["pub/1", false],
  ["../admin", false],
  ["a".repeat(129), false],
  [42, false],
  [null, false],
])("%j → %s", (value, expected) => {
  expect(isTenantId(value)).toBe(expected);
});
