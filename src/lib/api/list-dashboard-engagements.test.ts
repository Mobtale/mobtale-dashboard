import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { listDashboardEngagements } from "./list-dashboard-engagements";

afterEach(() => vi.unstubAllGlobals());

it("lists the newest page: GET /v1/dashboard/engagements", async () => {
  const requests = stubFetch(200, { items: [] });
  await expect(listDashboardEngagements("mdt_1")).resolves.toEqual({ items: [] });
  expect(requests[0]).toMatchObject({ url: "http://localhost:8080/v1/dashboard/engagements", method: "GET" });
});

it("filters by status from a cursor", async () => {
  const requests = stubFetch(200, { items: [] });
  await listDashboardEngagements("mdt_1", { status: "reversed", cursor: "abc" });
  expect(requests[0]?.url).toBe("http://localhost:8080/v1/dashboard/engagements?status=reversed&cursor=abc");
});
