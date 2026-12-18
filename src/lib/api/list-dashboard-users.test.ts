import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { listDashboardUsers } from "./list-dashboard-users";

afterEach(() => vi.unstubAllGlobals());

it("GET /v1/admin/dashboard-users", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(listDashboardUsers("mdt_1", "mdu_1")).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/dashboard-users?after=mdu_1",
    method: "GET",
    body: undefined,
  });
});
