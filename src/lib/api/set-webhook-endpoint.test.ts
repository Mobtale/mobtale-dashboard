import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { setWebhookEndpoint } from "./set-webhook-endpoint";

afterEach(() => vi.unstubAllGlobals());

it("POST /v1/admin/publishers/pub_1/webhook-endpoints", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(
    setWebhookEndpoint("mdt_1", "pub_1", { environment: "live", url: "https://p.example.com/h" }),
  ).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/publishers/pub_1/webhook-endpoints",
    method: "POST",
    body: { environment: "live", url: "https://p.example.com/h" },
  });
});
