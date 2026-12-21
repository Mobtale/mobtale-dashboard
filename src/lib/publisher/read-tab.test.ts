import { expect, it } from "vitest";
import { readTab } from "./read-tab";

const tabs = ["delivery", "engagement", "audience"] as const;

it.each<[string | string[] | undefined, string]>([
  ["audience", "audience"],
  [undefined, "delivery"],
  ["nonsense", "delivery"],
  [["audience"], "delivery"],
])("readTab(%j) = %s", (value, expected) => {
  expect(readTab(value, tabs)).toBe(expected);
});
