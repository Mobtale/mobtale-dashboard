import { expect, it } from "vitest";
import { exportFileName } from "./export-file-name";

it("names the file after the dates", () => {
  expect(exportFileName({ from: "2026-12-01", to: "2026-12-07", environment: "live" })).toBe(
    "events-2026-12-01-2026-12-07.csv",
  );
});
