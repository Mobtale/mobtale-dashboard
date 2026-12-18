import { expect, it } from "vitest";
import { blockableBrands } from "./blockable-brands";

const brand = (brandId: string) => ({ brandId, name: brandId, createdAt: "2026-12-18T00:00:00Z" });

it("leaves out brands already blocked", () => {
  expect(blockableBrands([brand("brd_1"), brand("brd_2")], ["brd_2", "brd_gone"])).toEqual([brand("brd_1")]);
});
