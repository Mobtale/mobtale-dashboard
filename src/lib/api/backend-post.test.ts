import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { backendPost } from "./backend-post";

afterEach(() => vi.unstubAllGlobals());

it.each([
  [undefined, undefined],
  [{ a: 1 }, { a: 1 }],
])("posts body %j", async (body, expected) => {
  const requests = stubFetch(200, {});
  await backendPost("/v1/x", "mdt_1", body);
  expect(requests[0]).toMatchObject({ method: "POST", body: expected });
});
