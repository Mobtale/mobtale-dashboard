import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { createBrand } from "./create-brand";

afterEach(() => vi.unstubAllGlobals());

it("creates: POST /v1/admin/brands", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(createBrand("mdt_1", { name: "Acme" })).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/brands",
    method: "POST",
    body: { name: "Acme" },
  });
});
