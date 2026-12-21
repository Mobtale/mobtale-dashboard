import { addDays } from "../reports/add-days";
import type { DayPoint } from "./day-point";

// Every day from from to to, both included, with the value given for it or 0,
// so a chart shows quiet days instead of skipping them.
export function daySeries(from: string, to: string, points: DayPoint[]): DayPoint[] {
  const byDay = new Map(points.map((point) => [point.day, point.value]));
  const series: DayPoint[] = [];
  for (let day = from; day <= to; day = addDays(day, 1)) {
    series.push({ day, value: byDay.get(day) ?? 0 });
  }
  return series;
}
