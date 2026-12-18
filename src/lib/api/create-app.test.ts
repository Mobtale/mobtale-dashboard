import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { createApp } from "./create-app";

afterEach(() => vi.unstubAllGlobals());

it("creates: POST /v1/admin/publishers/pub_1/apps", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(createApp("mdt_1", "pub_1", { name: "Shoply Web", platform: "web" })).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/publishers/pub_1/apps",
    method: "POST",
    body: { name: "Shoply Web", platform: "web" },
  });
});
