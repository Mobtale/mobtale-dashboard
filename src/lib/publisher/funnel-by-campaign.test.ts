import { expect, it } from "vitest";
import type { CampaignPerformance } from "../api/types/campaign-performance";
import { funnelByCampaign } from "./funnel-by-campaign";

const row = (day: string, campaignId: string, starts: number, verified: number) => ({
  day,
  publisherId: "pub_1",
  appId: "app_1",
  appName: "Campus Connect",
  environment: "live" as const,
  campaignId,
  campaignName: campaignId,
  served: 0,
  impressions: starts * 2,
  starts,
  verified,
  reversed: 0,
  rejected: 1,
});

it("adds each campaign's counts across days", () => {
  const report: CampaignPerformance = {
    from: "2026-12-20",
    to: "2026-12-21",
    totals: { served: 0, impressions: 0, starts: 0, verified: 0, reversed: 0, rejected: 0 },
    rows: [row("2026-12-20", "cmp_a", 4, 3), row("2026-12-21", "cmp_a", 2, 1), row("2026-12-21", "cmp_b", 1, 1)],
  };
  const funnels = funnelByCampaign(report);
  expect(funnels.get("cmp_a")).toEqual({ impressions: 12, starts: 6, verified: 4, rejected: 2, reversed: 0 });
  expect(funnels.get("cmp_b")).toEqual({ impressions: 2, starts: 1, verified: 1, rejected: 1, reversed: 0 });
});

it("is empty without a report", () => {
  expect(funnelByCampaign(undefined).size).toBe(0);
});
