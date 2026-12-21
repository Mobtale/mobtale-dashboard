import { expect, it } from "vitest";
import { formatDate } from "./format-date";

it("shows the date in India", () => {
  expect(formatDate("2026-12-21T20:00:00Z")).toBe("22 Dec 2026");
});
