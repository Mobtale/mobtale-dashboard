import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { backendGetText } from "./backend-get-text";

afterEach(() => vi.unstubAllGlobals());

it("sends the token and returns the body as text", async () => {
  const requests: { url: string; headers: unknown }[] = [];
  vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
    requests.push({ url, headers: init.headers });
    return new Response("day,events\n2026-12-01,3\n", { status: 200 });
  });
  await expect(backendGetText("/v1/x.csv", "mdt_1", "text/csv")).resolves.toBe("day,events\n2026-12-01,3\n");
  expect(requests).toEqual([
    { url: "http://localhost:8080/v1/x.csv", headers: { Authorization: "Bearer mdt_1", Accept: "text/csv" } },
  ]);
});

it("turns a JSON error into an ApiError", async () => {
  stubFetch(400, { code: "INVALID_REQUEST", message: "bad range", requestId: "req_3" });
  await expect(backendGetText("/v1/x.csv", "mdt_1", "text/csv")).rejects.toMatchObject({
    code: "INVALID_REQUEST",
    status: 400,
  });
});

it("reports a failed connection as NETWORK_ERROR", async () => {
  vi.stubGlobal("fetch", () => Promise.reject(new TypeError("fetch failed")));
  await expect(backendGetText("/v1/x.csv", "mdt_1", "text/csv")).rejects.toMatchObject({ code: "NETWORK_ERROR" });
});
