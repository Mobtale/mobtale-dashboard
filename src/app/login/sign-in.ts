"use server";

import { redirect } from "next/navigation";
import { getDashboardMe } from "@/lib/api/get-dashboard-me";
import { writeSessionToken } from "@/lib/auth/write-session-token";
import { homePathForRole } from "@/lib/roles/home-path-for-role";

export async function signIn(formData: FormData): Promise<void> {
  const token = String(formData.get("token") ?? "").trim();
  const actor = token ? await getDashboardMe(token).catch(() => undefined) : undefined;
  if (!actor) redirect("/login?error=1");
  await writeSessionToken(token);
  redirect(homePathForRole(actor.role));
}
