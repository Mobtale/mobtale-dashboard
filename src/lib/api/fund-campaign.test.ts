import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { fundCampaign } from "./fund-campaign";

afterEach(() => vi.unstubAllGlobals());

it("calls POST /v1/admin/campaigns/cmp_1/fund", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(fundCampaign("mdt_1", "cmp_1", { amountPaise: 50000, idempotencyKey: "k1" })).resolves.toEqual({
    result: true,
  });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/campaigns/cmp_1/fund",
    method: "POST",
    body: { amountPaise: 50000, idempotencyKey: "k1" },
  });
});
