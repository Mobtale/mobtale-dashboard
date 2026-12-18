import { afterEach, expect, it, vi } from "vitest";
import { listAllBrands } from "./list-all-brands";

afterEach(() => vi.unstubAllGlobals());

const brand = (brandId: string) => ({ brandId, name: brandId, createdAt: "2026-12-18T00:00:00Z" });

it("follows nextAfter until the last page", async () => {
  const urls: string[] = [];
  const pages = [{ items: [brand("brd_1")], nextAfter: "brd_1" }, { items: [brand("brd_2")] }];
  vi.stubGlobal("fetch", async (url: string) => {
    urls.push(url);
    return new Response(JSON.stringify(pages[urls.length - 1]), { status: 200 });
  });
  await expect(listAllBrands("mdt_1")).resolves.toEqual([brand("brd_1"), brand("brd_2")]);
  expect(urls).toEqual(["http://localhost:8080/v1/admin/brands", "http://localhost:8080/v1/admin/brands?after=brd_1"]);
});
