import { expect, it } from "vitest";
import { formatPaise } from "./format-paise";

it("formats paise as rupees with Indian grouping", () => {
  expect(formatPaise(123456789)).toBe("₹12,34,567.89");
  expect(formatPaise(400)).toBe("₹4.00");
});
