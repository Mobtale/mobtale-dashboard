import { expect, it } from "vitest";
import { canViewPath } from "./can-view-path";
import { navItemsForRole } from "./nav-items-for-role";

it.each([
  [
    "super_admin",
    ["/admin", "/admin/campaigns", "/admin/brands", "/admin/publishers", "/admin/users", "/admin/reports"],
  ],
  ["brand", ["/brand/campaigns", "/brand/reports"]],
  [
    "publisher",
    [
      "/publisher",
      "/publisher/apps",
      "/publisher/campaigns",
      "/publisher/analytics",
      "/publisher/transactions",
      "/publisher/earnings",
      "/publisher/quality",
      "/publisher/reports",
    ],
  ],
] as const)("%s sees %j, all of which it may open", (role, expected) => {
  const hrefs = navItemsForRole(role).map((item) => item.href);
  expect(hrefs).toEqual(expected);
  expect(hrefs.every((href) => canViewPath(role, href))).toBe(true);
});
