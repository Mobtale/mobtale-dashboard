import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { createCampaign } from "./create-campaign";

afterEach(() => vi.unstubAllGlobals());

it("POST /v1/admin/campaigns", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(createCampaign("mdt_1", { name: "x" } as never)).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/campaigns",
    method: "POST",
    body: { name: "x" },
  });
});
