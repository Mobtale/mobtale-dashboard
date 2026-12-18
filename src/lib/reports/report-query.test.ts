import { expect, it } from "vitest";
import { reportQuery } from "./report-query";

it("names the dates and leaves out an unset environment", () => {
  expect(reportQuery({ from: "2026-12-01", to: "2026-12-07" })).toBe("?from=2026-12-01&to=2026-12-07");
});

it("adds the environment when one is picked", () => {
  expect(reportQuery({ from: "2026-12-01", to: "2026-12-01", environment: "live" })).toBe(
    "?from=2026-12-01&to=2026-12-01&environment=live",
  );
});
