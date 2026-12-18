import Link from "next/link";
import { signOut } from "@/app/sign-out";
import type { DashboardActor } from "@/lib/api/types/dashboard-actor";
import { navItemsForRole } from "@/lib/roles/nav-items-for-role";

export function NavBar({ actor }: { actor: DashboardActor }) {
  return (
    <nav
      style={{
        display: "flex",
        gap: 16,
        alignItems: "center",
        padding: "12px 24px",
        background: "var(--surface)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <strong>Mobtale</strong>
      {navItemsForRole(actor.role).map((item) => (
        <Link key={item.href} href={item.href}>
          {item.label}
        </Link>
      ))}
      <span className="label" style={{ marginLeft: "auto" }}>
        {actor.name}
      </span>
      <form action={signOut}>
        <button type="submit">Sign out</button>
      </form>
    </nav>
  );
}
