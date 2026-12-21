import { expect, it } from "vitest";
import { listQuery } from "./list-query";

it("keeps only the values that are set, encoded", () => {
  expect(listQuery({ status: "verified", cursor: "a/b+c", appId: undefined, phase: "" })).toBe(
    "?status=verified&cursor=a%2Fb%2Bc",
  );
});

it("is empty when nothing is set", () => {
  expect(listQuery({ cursor: undefined })).toBe("");
});
