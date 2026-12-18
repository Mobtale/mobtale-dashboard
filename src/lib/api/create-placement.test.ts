import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { createPlacement } from "./create-placement";

afterEach(() => vi.unstubAllGlobals());

it("creates: POST /v1/admin/apps/app_1/placements", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(createPlacement("mdt_1", "app_1", { name: "Earn tab", gigTypes: ["video_poll"] })).resolves.toEqual({
    result: true,
  });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/apps/app_1/placements",
    method: "POST",
    body: { name: "Earn tab", gigTypes: ["video_poll"] },
  });
});
