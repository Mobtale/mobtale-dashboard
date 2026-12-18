import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { changeCampaignStatus } from "./change-campaign-status";

afterEach(() => vi.unstubAllGlobals());

it("calls POST /v1/admin/campaigns/cmp_1/pause", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(changeCampaignStatus("mdt_1", "cmp_1", "pause")).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/campaigns/cmp_1/pause",
    method: "POST",
    body: undefined,
  });
});
