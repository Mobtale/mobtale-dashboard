import { describe, expect, it } from "vitest";
import { canViewPath } from "./can-view-path";

describe("canViewPath", () => {
  it.each([
    ["super_admin", "/admin", true],
    ["super_admin", "/publisher/earnings", false],
    ["super_admin", "/publisher/webhooks", false],
    ["super_admin", "/brand/campaigns", true],
    ["brand", "/brand/campaigns", true],
    ["brand", "/admin", false],
    ["brand", "/publisher/earnings", false],
    ["brand", "/brandx", false],
    ["publisher", "/publisher/earnings", true],
    ["publisher", "/brand/campaigns", false],
    ["brand", "/brand/reports", true],
    ["brand", "/publisher/reports", false],
    ["publisher", "/publisher/reports", true],
    ["publisher", "/admin/reports", false],
  ] as const)("%s on %s → %s", (role, path, expected) => {
    expect(canViewPath(role, path)).toBe(expected);
  });
});
