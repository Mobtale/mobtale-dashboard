import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { backendGet } from "./backend-get";

afterEach(() => vi.unstubAllGlobals());

it("sends a GET with no body", async () => {
  const requests = stubFetch(200, { ok: 1 });
  await expect(backendGet("/v1/dashboard/me", "mdt_1")).resolves.toEqual({ ok: 1 });
  expect(requests[0]).toMatchObject({ url: "http://localhost:8080/v1/dashboard/me", method: "GET", body: undefined });
});
