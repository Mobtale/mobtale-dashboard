import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { getEventSummaries } from "./get-event-summaries";

afterEach(() => vi.unstubAllGlobals());

it("calls GET /v1/dashboard/reports/events with the filter", async () => {
  const requests = stubFetch(200, { rows: [] });
  await expect(
    getEventSummaries("mdt_1", { from: "2026-12-01", to: "2026-12-07", environment: "live" }),
  ).resolves.toEqual({
    rows: [],
  });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/dashboard/reports/events?from=2026-12-01&to=2026-12-07&environment=live",
    method: "GET",
  });
});
