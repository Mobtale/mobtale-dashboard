import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { blockDashboardBrand } from "./block-dashboard-brand";
import { listDashboardBlockedBrands } from "./list-dashboard-blocked-brands";
import { unblockDashboardBrand } from "./unblock-dashboard-brand";

afterEach(() => vi.unstubAllGlobals());

it.each([
  ["lists", () => listDashboardBlockedBrands("mdt_1"), "GET", "/v1/dashboard/blocked-brands"],
  ["blocks", () => blockDashboardBrand("mdt_1", "brd_1"), "PUT", "/v1/dashboard/blocked-brands/brd_1"],
  ["unblocks", () => unblockDashboardBrand("mdt_1", "brd_1"), "DELETE", "/v1/dashboard/blocked-brands/brd_1"],
] as const)("%s: %s %s", async (_name, call, method, path) => {
  const requests = stubFetch(200, { items: [] });
  await expect(call()).resolves.toEqual({ items: [] });
  expect(requests[0]).toMatchObject({ url: `http://localhost:8080${path}`, method, body: undefined });
});
