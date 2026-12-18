import { expect, it } from "vitest";
import { canViewPath } from "./can-view-path";
import { homePathForRole } from "./home-path-for-role";
import { navItemsForRole } from "./nav-items-for-role";

it.each(["super_admin", "brand", "publisher"] as const)("%s can view its home and every nav item", (role) => {
  expect(canViewPath(role, homePathForRole(role))).toBe(true);
  for (const item of navItemsForRole(role)) expect(canViewPath(role, item.href)).toBe(true);
});
