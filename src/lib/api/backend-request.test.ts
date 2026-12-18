import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { backendRequest } from "./backend-request";

afterEach(() => vi.unstubAllGlobals());

it("sends the token and a JSON body and returns the parsed response", async () => {
  const requests = stubFetch(200, { active: true });
  await expect(backendRequest("/v1/x", "mdt_1", { method: "POST", body: { reason: "r" } })).resolves.toEqual({
    active: true,
  });
  expect(requests).toEqual([
    {
      url: "http://localhost:8080/v1/x",
      method: "POST",
      headers: { Authorization: "Bearer mdt_1", Accept: "application/json", "Content-Type": "application/json" },
      body: { reason: "r" },
    },
  ]);
});

it("sends no body or content type when there is none", async () => {
  const requests = stubFetch(200, {});
  await backendRequest("/v1/x", "mdt_1", { method: "POST" });
  expect(requests[0]?.headers).toEqual({ Authorization: "Bearer mdt_1", Accept: "application/json" });
  expect(requests[0]?.body).toBeUndefined();
});

it("turns an error response into an ApiError", async () => {
  stubFetch(409, { code: "CAMPAIGN_STATE_CONFLICT", message: "no", requestId: "req_2", retryable: false });
  await expect(backendRequest("/v1/x", "mdt_1", { method: "POST" })).rejects.toMatchObject({
    code: "CAMPAIGN_STATE_CONFLICT",
    status: 409,
    requestId: "req_2",
  });
});

it("reports a failed connection as NETWORK_ERROR", async () => {
  vi.stubGlobal("fetch", () => Promise.reject(new TypeError("fetch failed")));
  await expect(backendRequest("/v1/x", "mdt_1", { method: "GET" })).rejects.toMatchObject({
    code: "NETWORK_ERROR",
    status: 0,
  });
});
