import { expect, it } from "vitest";
import { formatDay } from "./format-day";

it("shows the day and month of a calendar date", () => {
  expect(formatDay("2026-12-21")).toBe("21 Dec");
});
