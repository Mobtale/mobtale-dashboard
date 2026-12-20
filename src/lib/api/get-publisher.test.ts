import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { getPublisher } from "./get-publisher";

afterEach(() => vi.unstubAllGlobals());

it("calls GET /v1/admin/publishers/pub%2F1", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(getPublisher("mdt_1", "pub/1")).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/publishers/pub%2F1",
    method: "GET",
    body: undefined,
  });
});
