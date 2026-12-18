import { afterEach, expect, it, vi } from "vitest";
import { exportEventSummaries } from "./export-event-summaries";

afterEach(() => vi.unstubAllGlobals());

it("calls GET /v1/dashboard/reports/events/export with the filter", async () => {
  const urls: string[] = [];
  vi.stubGlobal("fetch", async (url: string) => {
    urls.push(url);
    return new Response("day\n", { status: 200 });
  });
  await expect(exportEventSummaries("mdt_1", { from: "2026-12-01", to: "2026-12-02" })).resolves.toBe("day\n");
  expect(urls).toEqual(["http://localhost:8080/v1/dashboard/reports/events/export?from=2026-12-01&to=2026-12-02"]);
});
