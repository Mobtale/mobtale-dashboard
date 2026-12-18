import type { DashboardRole } from "../api/types/dashboard-role";
import type { NavItem } from "./nav-item";

const navItems: Record<DashboardRole, NavItem[]> = {
  super_admin: [
    { label: "Overview", href: "/admin" },
    { label: "Campaigns", href: "/admin/campaigns" },
    { label: "Brands", href: "/admin/brands" },
    { label: "Publishers", href: "/admin/publishers" },
    { label: "Users", href: "/admin/users" },
  ],
  brand: [{ label: "Campaigns", href: "/brand/campaigns" }],
  publisher: [{ label: "Earnings", href: "/publisher/earnings" }],
};

export function navItemsForRole(role: DashboardRole): NavItem[] {
  return navItems[role];
}
