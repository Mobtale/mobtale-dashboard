import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { unblockBrand } from "./unblock-brand";

afterEach(() => vi.unstubAllGlobals());

it("unblocks: DELETE /v1/admin/publishers/pub_1/blocked-brands/brd_1", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(unblockBrand("mdt_1", "pub_1", "brd_1")).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/publishers/pub_1/blocked-brands/brd_1",
    method: "DELETE",
    body: undefined,
  });
});
