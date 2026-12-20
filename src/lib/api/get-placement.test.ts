import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { getPlacement } from "./get-placement";

afterEach(() => vi.unstubAllGlobals());

it("calls GET /v1/admin/placements/plc%2F1", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(getPlacement("mdt_1", "plc/1")).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/placements/plc%2F1",
    method: "GET",
    body: undefined,
  });
});
