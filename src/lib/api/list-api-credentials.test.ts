import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { listApiCredentials } from "./list-api-credentials";

afterEach(() => vi.unstubAllGlobals());

it("lists: GET /v1/admin/apps/app_1/api-credentials", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(listApiCredentials("mdt_1", "app_1")).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/apps/app_1/api-credentials",
    method: "GET",
    body: undefined,
  });
});
