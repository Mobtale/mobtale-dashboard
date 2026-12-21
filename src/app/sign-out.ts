"use server";

import { redirect } from "next/navigation";
import { endSession } from "@/lib/api/end-session";
import { clearSessionToken } from "@/lib/auth/clear-session-token";
import { readSessionToken } from "@/lib/auth/read-session-token";

// Ends the backend session too, so the token stops working even if the
// cookie was copied. The cookie goes either way.
export async function signOut(): Promise<void> {
  const token = await readSessionToken();
  if (token) await endSession(token).catch(() => undefined);
  await clearSessionToken();
  redirect("/login");
}
