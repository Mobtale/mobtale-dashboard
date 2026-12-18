import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { listPublisherApps } from "./list-publisher-apps";

afterEach(() => vi.unstubAllGlobals());

it("lists: GET /v1/admin/publishers/pub%2F1/apps", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(listPublisherApps("mdt_1", "pub/1")).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/publishers/pub%2F1/apps",
    method: "GET",
    body: undefined,
  });
});
