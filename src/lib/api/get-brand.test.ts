import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { getBrand } from "./get-brand";

afterEach(() => vi.unstubAllGlobals());

it("calls GET /v1/admin/brands/brd%2F1", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(getBrand("mdt_1", "brd/1")).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/brands/brd%2F1",
    method: "GET",
    body: undefined,
  });
});
