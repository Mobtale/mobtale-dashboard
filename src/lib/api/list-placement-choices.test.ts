import { afterEach, expect, it, vi } from "vitest";
import { listPlacementChoices } from "./list-placement-choices";

afterEach(() => vi.unstubAllGlobals());

const at = "2026-12-18T00:00:00Z";
const responses: Record<string, unknown> = {
  "/v1/admin/publishers": { items: [{ publisherId: "pub_1", name: "Shoply", createdAt: at }] },
  "/v1/admin/publishers/pub_1/apps": {
    items: [
      { appId: "app_1", publisherId: "pub_1", name: "Android", platform: "android", createdAt: at },
      { appId: "app_2", publisherId: "pub_1", name: "Web", platform: "web", createdAt: at },
    ],
  },
  "/v1/admin/apps/app_1/placements": {
    items: [{ placementId: "plc_1", appId: "app_1", name: "Earn tab", gigTypes: ["video_poll"], createdAt: at }],
  },
  "/v1/admin/apps/app_2/placements": { items: [] },
};

it("labels every placement with its publisher and app", async () => {
  vi.stubGlobal("fetch", async (url: string) => {
    const body = responses[url.replace("http://localhost:8080", "")];
    return new Response(JSON.stringify(body), { status: body ? 200 : 404 });
  });
  await expect(listPlacementChoices("mdt_1")).resolves.toEqual([
    { placementId: "plc_1", label: "Shoply / Android / Earn tab", gigTypes: ["video_poll"] },
  ]);
});
