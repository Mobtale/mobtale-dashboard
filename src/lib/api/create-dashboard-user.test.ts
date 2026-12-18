import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { createDashboardUser } from "./create-dashboard-user";

afterEach(() => vi.unstubAllGlobals());

it("POST /v1/admin/dashboard-users", async () => {
  const requests = stubFetch(200, { result: true });
  await expect(createDashboardUser("mdt_1", { name: "Asha", role: "super_admin" })).resolves.toEqual({ result: true });
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/dashboard-users",
    method: "POST",
    body: { name: "Asha", role: "super_admin" },
  });
});
