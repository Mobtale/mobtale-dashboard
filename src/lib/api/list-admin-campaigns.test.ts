import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { listAdminCampaigns } from "./list-admin-campaigns";

afterEach(() => vi.unstubAllGlobals());

it("calls GET /v1/admin/campaigns?cursor=c%201", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(listAdminCampaigns("mdt_1", "c 1")).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/campaigns?cursor=c%201",
    method: "GET",
    body: undefined,
  });
});

it("asks for the first page without a cursor", async () => {
  const requests = stubFetch(200, { items: [] });
  await listAdminCampaigns("mdt_1");
  expect(requests[0]?.url).toBe("http://localhost:8080/v1/admin/campaigns");
});
