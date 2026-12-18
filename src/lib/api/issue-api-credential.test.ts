import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { issueApiCredential } from "./issue-api-credential";

afterEach(() => vi.unstubAllGlobals());

it("issues: POST /v1/admin/apps/app_1/api-credentials", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(issueApiCredential("mdt_1", "app_1", { environment: "sandbox" })).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/apps/app_1/api-credentials",
    method: "POST",
    body: { environment: "sandbox" },
  });
});
