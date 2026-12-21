import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { getCommerceReport } from "./get-commerce-report";

afterEach(() => vi.unstubAllGlobals());

it("calls GET /v1/dashboard/reports/commerce with the filter", async () => {
  const requests = stubFetch(200, { days: [] });
  await getCommerceReport("mdt_1", { from: "2026-12-01", to: "2026-12-07", environment: "live" });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/dashboard/reports/commerce?from=2026-12-01&to=2026-12-07&environment=live",
    method: "GET",
  });
});
