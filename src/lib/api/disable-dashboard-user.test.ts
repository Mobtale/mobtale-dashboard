import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { disableDashboardUser } from "./disable-dashboard-user";

afterEach(() => vi.unstubAllGlobals());

it("POST /v1/admin/dashboard-users/mdu_1/disable", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(disableDashboardUser("mdt_1", "mdu_1")).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/dashboard-users/mdu_1/disable",
    method: "POST",
    body: undefined,
  });
});
