import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { listBlockedBrands } from "./list-blocked-brands";

afterEach(() => vi.unstubAllGlobals());

it("lists: GET /v1/admin/publishers/pub_1/blocked-brands", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(listBlockedBrands("mdt_1", "pub_1")).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/publishers/pub_1/blocked-brands",
    method: "GET",
    body: undefined,
  });
});
