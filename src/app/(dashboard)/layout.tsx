import type { ReactNode } from "react";
import { NavBar } from "@/components/nav-bar";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const { actor } = await requireSignedInActor();
  return (
    <div className="shell">
      <NavBar actor={actor} />
      <main>{children}</main>
    </div>
  );
}
