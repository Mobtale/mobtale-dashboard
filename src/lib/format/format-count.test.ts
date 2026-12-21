import { expect, it } from "vitest";
import { formatCount } from "./format-count";

it("groups the Indian way", () => {
  expect(formatCount(1234567)).toBe("12,34,567");
  expect(formatCount(0)).toBe("0");
});
