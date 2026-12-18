import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { startEmergencyStop } from "./start-emergency-stop";

afterEach(() => vi.unstubAllGlobals());

it("calls POST /v1/admin/emergency-stop", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(startEmergencyStop("mdt_1", { reason: "bad creative" })).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/emergency-stop",
    method: "POST",
    body: { reason: "bad creative" },
  });
});
