import { expect, it } from "vitest";
import { outcomePath } from "./outcome-path";

it.each([
  [{ ok: true, done: "funded" }, "/admin/campaigns/cmp_1?done=funded"],
  [
    { ok: false, code: "BUDGET_EXHAUSTED", requestId: "req_1" },
    "/admin/campaigns/cmp_1?error=BUDGET_EXHAUSTED&requestId=req_1",
  ],
  [{ ok: false, code: "NOT_CONFIRMED" }, "/admin/campaigns/cmp_1?error=NOT_CONFIRMED"],
] as const)("%j → %s", (outcome, expected) => {
  expect(outcomePath("/admin/campaigns/cmp_1", outcome)).toBe(expected);
});
