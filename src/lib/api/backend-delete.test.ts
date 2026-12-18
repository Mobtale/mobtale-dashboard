import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { backendDelete } from "./backend-delete";

afterEach(() => vi.unstubAllGlobals());

it("sends DELETE with no body", async () => {
  const requests = stubFetch(200, { ok: true });
  await expect(backendDelete("/v1/x", "mdt_1")).resolves.toEqual({ ok: true });
  expect(requests[0]).toMatchObject({ url: "http://localhost:8080/v1/x", method: "DELETE", body: undefined });
  expect(requests[0]?.headers["Content-Type"]).toBeUndefined();
});
