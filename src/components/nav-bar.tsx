import { signOut } from "@/app/sign-out";
import type { DashboardActor } from "@/lib/api/types/dashboard-actor";
import { homePathForRole } from "@/lib/roles/home-path-for-role";
import { navItemsForRole } from "@/lib/roles/nav-items-for-role";
import { roleLabel } from "@/lib/roles/role-label";
import { NavLink } from "./nav-link";

// unreadCount is the signed-in user's unread notifications, when it could be read.
export function NavBar({ actor, unreadCount }: { actor: DashboardActor; unreadCount: number | undefined }) {
  const home = homePathForRole(actor.role);
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark">M</span>
        <span>MOBTALE</span>
      </div>
      <div className="workspace">
        <div className="workspace-name">{actor.name}</div>
        <div className="label">{roleLabel(actor.role)}</div>
      </div>
      <nav className="nav">
        {navItemsForRole(actor.role).map((item) => (
          <NavLink
            key={item.href}
            href={item.href}
            label={item.label}
            exact={item.href === home}
            badge={item.href.endsWith("/notifications") ? unreadCount : undefined}
          />
        ))}
      </nav>
      <form action={signOut} className="sign-out">
        <button type="submit" className="quiet">
          Sign out
        </button>
      </form>
    </aside>
  );
}
