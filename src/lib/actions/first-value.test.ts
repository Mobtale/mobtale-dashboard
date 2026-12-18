import { expect, it } from "vitest";
import { firstValue } from "./first-value";

it.each([
  [{ name: ["a", "b"] }, "name", "a"],
  [{ name: [] }, "name", ""],
  [{}, "name", ""],
])("%j %s → %j", (values, key, expected) => {
  expect(firstValue(values, key)).toBe(expected);
});
