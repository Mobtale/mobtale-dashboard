import { afterEach, expect, it, vi } from "vitest";
import { listAllPublishers } from "./list-all-publishers";

afterEach(() => vi.unstubAllGlobals());

const publisher = (publisherId: string) => ({ publisherId, name: publisherId, createdAt: "2026-12-18T00:00:00Z" });

it("follows nextAfter until the last page", async () => {
  const urls: string[] = [];
  const pages = [{ items: [publisher("pub_1")], nextAfter: "pub_1" }, { items: [publisher("pub_2")] }];
  vi.stubGlobal("fetch", async (url: string) => {
    urls.push(url);
    return new Response(JSON.stringify(pages[urls.length - 1]), { status: 200 });
  });
  await expect(listAllPublishers("mdt_1")).resolves.toEqual([publisher("pub_1"), publisher("pub_2")]);
  expect(urls).toEqual([
    "http://localhost:8080/v1/admin/publishers",
    "http://localhost:8080/v1/admin/publishers?after=pub_1",
  ]);
});
