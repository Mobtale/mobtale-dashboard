import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { listDashboardApps } from "./list-dashboard-apps";

afterEach(() => vi.unstubAllGlobals());

it("calls GET /v1/dashboard/apps", async () => {
  const requests = stubFetch(200, { items: [] });
  await expect(listDashboardApps("mdt_1")).resolves.toEqual({ items: [] });
  expect(requests[0]).toMatchObject({ url: "http://localhost:8080/v1/dashboard/apps", method: "GET" });
});
