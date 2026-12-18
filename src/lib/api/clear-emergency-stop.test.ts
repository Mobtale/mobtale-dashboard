import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { clearEmergencyStop } from "./clear-emergency-stop";

afterEach(() => vi.unstubAllGlobals());

it("calls POST /v1/admin/emergency-stop/clear", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(clearEmergencyStop("mdt_1")).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/emergency-stop/clear",
    method: "POST",
    body: undefined,
  });
});
