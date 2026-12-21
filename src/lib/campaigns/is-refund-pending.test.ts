import { expect, it } from "vitest";
import { isRefundPending } from "./is-refund-pending";

it("is pending for an ended campaign not yet refunded", () => {
  expect(isRefundPending({ status: "ended" })).toBe(true);
});

it("is not pending once refunded", () => {
  expect(isRefundPending({ status: "ended", refundedAt: "2026-12-20T17:14:50Z" })).toBe(false);
});

it.each(["draft", "active", "paused"] as const)("is not pending while %s", (status) => {
  expect(isRefundPending({ status })).toBe(false);
});
