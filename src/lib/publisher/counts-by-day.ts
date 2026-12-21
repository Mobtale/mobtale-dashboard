import type { DayPoint } from "./day-point";
import { countBy } from "./count-by";

// One count per day, added up across the rows of that day.
export function countsByDay<Row extends { day: string }>(rows: Row[], countOf: (row: Row) => number): DayPoint[] {
  return countBy(
    rows,
    (row) => row.day,
    (row) => ({ value: countOf(row) }),
  ).map((group) => ({ day: group.key, value: group.counts.value }));
}
