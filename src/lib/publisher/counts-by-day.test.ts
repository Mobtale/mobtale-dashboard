import { expect, it } from "vitest";
import { countsByDay } from "./counts-by-day";

it("adds up each day's rows", () => {
  const rows = [
    { day: "2026-12-20", requests: 3 },
    { day: "2026-12-21", requests: 2 },
    { day: "2026-12-20", requests: 4 },
  ];
  expect(countsByDay(rows, (row) => row.requests)).toEqual([
    { day: "2026-12-20", value: 7 },
    { day: "2026-12-21", value: 2 },
  ]);
});
