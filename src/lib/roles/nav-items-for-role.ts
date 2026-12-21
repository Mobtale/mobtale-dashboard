import type { DashboardRole } from "../api/types/dashboard-role";
import type { NavItem } from "./nav-item";

const navItems: Record<DashboardRole, NavItem[]> = {
  super_admin: [
    { label: "Overview", href: "/admin" },
    { label: "Campaigns", href: "/admin/campaigns" },
    { label: "Brands", href: "/admin/brands" },
    { label: "Publishers", href: "/admin/publishers" },
    { label: "Users", href: "/admin/users" },
    { label: "Reports", href: "/admin/reports" },
  ],
  brand: [
    { label: "Campaigns", href: "/brand/campaigns" },
    { label: "Reports", href: "/brand/reports" },
  ],
  publisher: [
    { label: "Home", href: "/publisher" },
    { label: "Configuration", href: "/publisher/apps" },
    { label: "Campaigns", href: "/publisher/campaigns" },
    { label: "Analytics", href: "/publisher/analytics" },
    { label: "Transactions", href: "/publisher/transactions" },
    { label: "Earnings", href: "/publisher/earnings" },
    { label: "Fraud & quality", href: "/publisher/quality" },
    { label: "Reports", href: "/publisher/reports" },
  ],
};

export function navItemsForRole(role: DashboardRole): NavItem[] {
  return navItems[role];
}
