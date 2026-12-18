import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { listPublishers } from "./list-publishers";

afterEach(() => vi.unstubAllGlobals());

it("first page: GET /v1/admin/publishers", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(listPublishers("mdt_1")).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/publishers",
    method: "GET",
    body: undefined,
  });
});

it("next page: GET /v1/admin/publishers", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(listPublishers("mdt_1", "pub_1")).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/publishers?after=pub_1",
    method: "GET",
    body: undefined,
  });
});
