import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { listPublisherCampaigns } from "./list-publisher-campaigns";

afterEach(() => vi.unstubAllGlobals());

it("lists every phase: GET /v1/dashboard/publisher-campaigns", async () => {
  const requests = stubFetch(200, { items: [] });
  await listPublisherCampaigns("mdt_1");
  expect(requests[0]).toMatchObject({ url: "http://localhost:8080/v1/dashboard/publisher-campaigns", method: "GET" });
});

it("asks for one phase from a cursor", async () => {
  const requests = stubFetch(200, { items: [] });
  await listPublisherCampaigns("mdt_1", { phase: "upcoming", cursor: "abc" });
  expect(requests[0]?.url).toBe("http://localhost:8080/v1/dashboard/publisher-campaigns?phase=upcoming&cursor=abc");
});
