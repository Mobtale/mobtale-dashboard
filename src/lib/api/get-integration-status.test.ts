import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { getIntegrationStatus } from "./get-integration-status";

afterEach(() => vi.unstubAllGlobals());

it("calls GET /v1/dashboard/integration", async () => {
  const requests = stubFetch(200, { items: [] });
  await expect(getIntegrationStatus("mdt_1")).resolves.toEqual({ items: [] });
  expect(requests[0]).toMatchObject({ url: "http://localhost:8080/v1/dashboard/integration", method: "GET" });
});
