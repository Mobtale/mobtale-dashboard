import { expect, it } from "vitest";
import { brandNameForId } from "./brand-name-for-id";

const brands = [{ brandId: "brd_1", name: "Acme", category: "other" as const, createdAt: "2026-12-18T00:00:00Z" }];

it.each([
  ["brd_1", "Acme"],
  ["brd_2", "brd_2"],
])("%s → %s", (brandId, expected) => {
  expect(brandNameForId(brands, brandId)).toBe(expected);
});
