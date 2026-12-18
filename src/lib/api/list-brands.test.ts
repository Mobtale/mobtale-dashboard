import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { listBrands } from "./list-brands";

afterEach(() => vi.unstubAllGlobals());

it("first page: GET /v1/admin/brands", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(listBrands("mdt_1")).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({ url: "http://localhost:8080/v1/admin/brands", method: "GET", body: undefined });
});

it("next page: GET /v1/admin/brands", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(listBrands("mdt_1", "brd_a b")).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/brands?after=brd_a%20b",
    method: "GET",
    body: undefined,
  });
});
