import type { ReactNode } from "react";
import { NavBar } from "@/components/nav-bar";
import { listNotifications } from "@/lib/api/list-notifications";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const { actor, token } = await requireSignedInActor();
  // The badge is a nicety: a failed read leaves it off and the page still loads.
  const unreadCount = await listNotifications(token, undefined, 1).then(
    (page) => page.unreadCount,
    () => undefined,
  );
  return (
    <div className="shell">
      <NavBar actor={actor} unreadCount={unreadCount} />
      <main>{children}</main>
    </div>
  );
}
