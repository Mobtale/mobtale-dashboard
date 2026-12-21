import { expect, it } from "vitest";
import { canViewPath } from "./can-view-path";
import { navItemsForRole } from "./nav-items-for-role";

it.each([
  [
    "super_admin",
    [
      "/admin",
      "/admin/campaigns",
      "/admin/brands",
      "/admin/publishers",
      "/admin/users",
      "/admin/reports",
      "/admin/support",
      "/admin/notifications",
      "/admin/account",
    ],
  ],
  [
    "brand",
    ["/brand/campaigns", "/brand/reports", "/brand/support", "/brand/notifications", "/brand/team", "/brand/account"],
  ],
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
      "/publisher/support",
      "/publisher/notifications",
      "/publisher/team",
      "/publisher/account",
    ],
  ],
] as const)("%s sees %j, all of which it may open", (role, expected) => {
  const hrefs = navItemsForRole(role).map((item) => item.href);
  expect(hrefs).toEqual(expected);
  expect(hrefs.every((href) => canViewPath(role, href))).toBe(true);
});
