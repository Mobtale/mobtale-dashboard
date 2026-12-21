import { expect, it } from "vitest";
import { canViewPath } from "./can-view-path";
import { roleBasePath } from "./role-base-path";

it.each([
  ["super_admin", "/admin"],
  ["brand", "/brand"],
  ["publisher", "/publisher"],
] as const)("%s → %s, which it may open", (role, expected) => {
  expect(roleBasePath(role)).toBe(expected);
  expect(canViewPath(role, `${roleBasePath(role)}/support`)).toBe(true);
});
