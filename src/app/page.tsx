import { redirect } from "next/navigation";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { homePathForRole } from "@/lib/roles/home-path-for-role";

export default async function HomePage() {
  const { actor } = await requireSignedInActor();
  redirect(homePathForRole(actor.role));
}
