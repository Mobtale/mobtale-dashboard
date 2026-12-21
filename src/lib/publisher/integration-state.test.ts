import { expect, it } from "vitest";
import type { IntegrationStatus } from "../api/types/integration-status";
import { integrationState } from "./integration-state";

const status = (recentEvents: number): IntegrationStatus => ({
  appId: "app_1",
  appName: "Campus Connect",
  environment: "live",
  platform: "android",
  sdkVersion: "1.2.0",
  lastEventAt: "2026-12-21T05:00:00Z",
  recentEvents,
});

it("is healthy while events keep arriving", () => {
  expect(integrationState(status(12), 86400)).toEqual({ text: "Sending events", tone: "good" });
});

it("warns when the recent window went quiet", () => {
  expect(integrationState(status(0), 86400)).toEqual({ text: "No events in 24 h", tone: "warn" });
});

it("says when an app never sent anything", () => {
  expect(integrationState(undefined, 86400)).toEqual({ text: "No events yet", tone: "neutral" });
});
