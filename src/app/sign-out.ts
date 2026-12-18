"use server";

import { redirect } from "next/navigation";
import { clearSessionToken } from "@/lib/auth/clear-session-token";

export async function signOut(): Promise<void> {
  await clearSessionToken();
  redirect("/login");
}
