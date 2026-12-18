import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { getCampaignPerformance } from "./get-campaign-performance";

afterEach(() => vi.unstubAllGlobals());

it("calls GET /v1/dashboard/reports/performance with the filter", async () => {
  const requests = stubFetch(200, { rows: [] });
  await getCampaignPerformance("mdt_1", { from: "2026-12-01", to: "2026-12-07" });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/dashboard/reports/performance?from=2026-12-01&to=2026-12-07",
    method: "GET",
  });
});
