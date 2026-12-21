import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { listDashboardRedemptions } from "./list-dashboard-redemptions";

afterEach(() => vi.unstubAllGlobals());

it("lists the newest page: GET /v1/dashboard/redemptions", async () => {
  const requests = stubFetch(200, { items: [] });
  await expect(listDashboardRedemptions("mdt_1")).resolves.toEqual({ items: [] });
  expect(requests[0]).toMatchObject({ url: "http://localhost:8080/v1/dashboard/redemptions", method: "GET" });
});

it("filters by status from a cursor", async () => {
  const requests = stubFetch(200, { items: [] });
  await listDashboardRedemptions("mdt_1", { status: "confirmed", cursor: "abc" });
  expect(requests[0]?.url).toBe("http://localhost:8080/v1/dashboard/redemptions?status=confirmed&cursor=abc");
});
