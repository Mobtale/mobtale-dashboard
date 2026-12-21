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
    { label: "Support", href: "/admin/support" },
    { label: "Notifications", href: "/admin/notifications" },
    { label: "Account", href: "/admin/account" },
  ],
  brand: [
    { label: "Campaigns", href: "/brand/campaigns" },
    { label: "Reports", href: "/brand/reports" },
    { label: "Support", href: "/brand/support" },
    { label: "Notifications", href: "/brand/notifications" },
    { label: "Team", href: "/brand/team" },
    { label: "Account", href: "/brand/account" },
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
    { label: "Support", href: "/publisher/support" },
    { label: "Notifications", href: "/publisher/notifications" },
    { label: "Team", href: "/publisher/team" },
    { label: "Account", href: "/publisher/account" },
  ],
};

export function navItemsForRole(role: DashboardRole): NavItem[] {
  return navItems[role];
}
