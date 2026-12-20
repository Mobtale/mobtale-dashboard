import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { backendPut } from "./backend-put";

afterEach(() => vi.unstubAllGlobals());

it("sends PUT with no body", async () => {
  const requests = stubFetch(200, { ok: true });
  await expect(backendPut("/v1/x", "mdt_1")).resolves.toEqual({ ok: true });
  expect(requests[0]).toMatchObject({ url: "http://localhost:8080/v1/x", method: "PUT", body: undefined });
  expect(requests[0]?.headers["Content-Type"]).toBeUndefined();
});

it("sends PUT with a JSON body when given one", async () => {
  const requests = stubFetch(200, { ok: true });
  await backendPut("/v1/x", "mdt_1", { url: "https://a.example" });
  expect(requests[0]).toMatchObject({ method: "PUT", body: { url: "https://a.example" } });
  expect(requests[0]?.headers["Content-Type"]).toBe("application/json");
});
