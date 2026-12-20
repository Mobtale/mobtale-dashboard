import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { listDashboardWebhookEndpoints } from "./list-dashboard-webhook-endpoints";
import { setDashboardWebhookEndpoint } from "./set-dashboard-webhook-endpoint";

afterEach(() => vi.unstubAllGlobals());

it("lists: GET /v1/dashboard/webhook-endpoints", async () => {
  const requests = stubFetch(200, { items: [] });
  await expect(listDashboardWebhookEndpoints("mdt_1")).resolves.toEqual({ items: [] });
  expect(requests[0]).toMatchObject({ url: "http://localhost:8080/v1/dashboard/webhook-endpoints", method: "GET" });
});

it("sets: PUT /v1/dashboard/webhook-endpoints/live with the url", async () => {
  const requests = stubFetch(200, { signingSecret: "whsec_1" });
  await setDashboardWebhookEndpoint("mdt_1", "live", { url: "https://hooks.example/mobtale" });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/dashboard/webhook-endpoints/live",
    method: "PUT",
    body: { url: "https://hooks.example/mobtale" },
  });
});
