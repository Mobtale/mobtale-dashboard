import { expect, it } from "vitest";
import { isEnvironment } from "./is-environment";

it.each([
  ["sandbox", true],
  ["live", true],
  ["production", false],
  ["", false],
  [undefined, false],
])("%j → %s", (value, expected) => {
  expect(isEnvironment(value)).toBe(expected);
});
