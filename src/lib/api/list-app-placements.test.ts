import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { listAppPlacements } from "./list-app-placements";

afterEach(() => vi.unstubAllGlobals());

it("lists: GET /v1/admin/apps/app_1/placements", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(listAppPlacements("mdt_1", "app_1")).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/apps/app_1/placements",
    method: "GET",
    body: undefined,
  });
});
