import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { createPublisher } from "./create-publisher";

afterEach(() => vi.unstubAllGlobals());

it("creates: POST /v1/admin/publishers", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(createPublisher("mdt_1", { name: "Shoply" })).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/publishers",
    method: "POST",
    body: { name: "Shoply" },
  });
});
