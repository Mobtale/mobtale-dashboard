import { afterEach, expect, it, vi } from "vitest";
import { listAllDashboardBrands } from "./list-all-dashboard-brands";

afterEach(() => vi.unstubAllGlobals());

it("follows nextAfter until the last page", async () => {
  const urls: string[] = [];
  const pages = [
    { items: [{ brandId: "brd_1", name: "Apple Fizz" }], nextAfter: "brd_1" },
    { items: [{ brandId: "brd_2", name: "Zesty Cola" }] },
  ];
  vi.stubGlobal("fetch", async (url: string) => {
    urls.push(url);
    return new Response(JSON.stringify(pages[urls.length - 1]), { status: 200 });
  });
  await expect(listAllDashboardBrands("mdt_1")).resolves.toEqual([
    { brandId: "brd_1", name: "Apple Fizz" },
    { brandId: "brd_2", name: "Zesty Cola" },
  ]);
  expect(urls).toEqual([
    "http://localhost:8080/v1/dashboard/brands",
    "http://localhost:8080/v1/dashboard/brands?after=brd_1",
  ]);
});
