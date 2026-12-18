import { expect, it } from "vitest";
import { readReportFilter } from "./read-report-filter";

const now = new Date("2026-12-18T19:30:00Z");

it("defaults to the last days up to today in the zone", () => {
  expect(readReportFilter({}, now, "Asia/Kolkata", 7)).toEqual({ from: "2026-12-13", to: "2026-12-19" });
});

it("keeps valid dates and environment from the query", () => {
  expect(
    readReportFilter({ from: "2026-12-01", to: "2026-12-05", environment: "sandbox" }, now, "Asia/Kolkata", 7),
  ).toEqual({ from: "2026-12-01", to: "2026-12-05", environment: "sandbox" });
});

it("counts the default back from a given end date", () => {
  expect(readReportFilter({ to: "2026-12-10" }, now, "UTC", 3)).toEqual({ from: "2026-12-08", to: "2026-12-10" });
});

it("ignores malformed values and repeated keys", () => {
  expect(
    readReportFilter({ from: "yesterday", to: ["2026-12-10", "2026-12-11"], environment: "prod" }, now, "UTC", 1),
  ).toEqual({ from: "2026-12-18", to: "2026-12-18" });
});
