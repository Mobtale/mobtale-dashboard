import { expect, it } from "vitest";
import { presetFilter } from "./preset-filter";

it("counts today as the last day", () => {
  expect(presetFilter("2026-12-21", 7)).toEqual({ from: "2026-12-15", to: "2026-12-21" });
  expect(presetFilter("2026-12-21", 1, "live")).toEqual({ from: "2026-12-21", to: "2026-12-21", environment: "live" });
});
