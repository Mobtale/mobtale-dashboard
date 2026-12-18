import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { listDashboardPayouts } from "./list-dashboard-payouts";

afterEach(() => vi.unstubAllGlobals());

it("lists the newest page: GET /v1/dashboard/payouts", async () => {
  const requests = stubFetch(200, { items: [] });
  await expect(listDashboardPayouts("mdt_1")).resolves.toEqual({ items: [] });
  expect(requests[0]).toMatchObject({ url: "http://localhost:8080/v1/dashboard/payouts", method: "GET" });
});

it("asks for the page after a cursor", async () => {
  const requests = stubFetch(200, { items: [] });
  await listDashboardPayouts("mdt_1", "a/b+c");
  expect(requests[0]?.url).toBe("http://localhost:8080/v1/dashboard/payouts?cursor=a%2Fb%2Bc");
});
