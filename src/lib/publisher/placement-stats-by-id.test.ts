import { expect, it } from "vitest";
import type { DeliveryReport } from "../api/types/delivery-report";
import type { EarningsReport } from "../api/types/earnings-report";
import { placementStatsById } from "./placement-stats-by-id";

const counts = { requests: 0, filled: 0, noGigs: 0, dailyCapReached: 0, paused: 0, served: 0 };
const row = (day: string, placementId: string, requests: number, filled: number, served: number) => ({
  day,
  appId: "app_1",
  appName: "Campus Connect",
  placementId,
  placementName: placementId,
  environment: "live" as const,
  ...counts,
  requests,
  filled,
  served,
});

it("adds request counts per placement and takes earnings as the backend added them up", () => {
  const delivery: DeliveryReport = {
    from: "2026-12-20",
    to: "2026-12-21",
    totals: counts,
    rows: [
      row("2026-12-20", "plc_feed", 10, 8, 9),
      row("2026-12-21", "plc_feed", 5, 5, 6),
      row("2026-12-21", "plc_rewards", 2, 0, 0),
    ],
  };
  const earnings: EarningsReport = {
    from: "2026-12-20",
    to: "2026-12-21",
    totals: { verified: 3, reversed: 0, earnedPaise: 900, reversedPaise: 0 },
    impressions: 0,
    days: [],
    rows: [],
    placements: [
      {
        appId: "app_1",
        appName: "Campus Connect",
        placementId: "plc_feed",
        placementName: "Feed",
        verified: 3,
        reversed: 0,
        earnedPaise: 900,
        reversedPaise: 0,
      },
    ],
  };
  const stats = placementStatsById(delivery, earnings);
  expect(stats.get("plc_feed")).toEqual({ requests: 15, filled: 13, served: 15, verified: 3, earnedPaise: 900 });
  expect(stats.get("plc_rewards")).toEqual({ requests: 2, filled: 0, served: 0, verified: 0 });
});

it("is empty without reports", () => {
  expect(placementStatsById(undefined, undefined).size).toBe(0);
});
