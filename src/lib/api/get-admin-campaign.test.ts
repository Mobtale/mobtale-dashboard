import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { getAdminCampaign } from "./get-admin-campaign";

afterEach(() => vi.unstubAllGlobals());

it("calls GET /v1/admin/campaigns/cmp%2F1", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(getAdminCampaign("mdt_1", "cmp/1")).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/campaigns/cmp%2F1",
    method: "GET",
    body: undefined,
  });
});
