import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { revokeApiCredential } from "./revoke-api-credential";

afterEach(() => vi.unstubAllGlobals());

it("revokes: POST /v1/admin/api-credentials/key_1/revoke", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(revokeApiCredential("mdt_1", "key_1")).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/api-credentials/key_1/revoke",
    method: "POST",
    body: undefined,
  });
});
