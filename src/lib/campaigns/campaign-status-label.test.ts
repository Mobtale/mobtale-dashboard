import { expect, it } from "vitest";
import { campaignStatusLabel } from "./campaign-status-label";

it("says an ended campaign is still waiting for its refund", () => {
  expect(campaignStatusLabel({ status: "ended" })).toBe("ended, refund pending");
});

it("shows the plain status otherwise", () => {
  expect(campaignStatusLabel({ status: "ended", refundedAt: "2026-12-20T17:14:50Z" })).toBe("ended");
  expect(campaignStatusLabel({ status: "active" })).toBe("active");
});
