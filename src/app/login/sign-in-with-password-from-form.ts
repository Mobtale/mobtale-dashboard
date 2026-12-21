"use server";

import { redirect } from "next/navigation";
import { ApiError } from "@/lib/api/api-error";
import { signInWithPassword } from "@/lib/api/sign-in-with-password";
import { writeSessionToken } from "@/lib/auth/write-session-token";
import { homePathForRole } from "@/lib/roles/home-path-for-role";

// The backend answers every refusal the same way, so the page does too.
export async function signInWithPasswordFromForm(formData: FormData): Promise<void> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  if (!email.trim() || !password) redirect("/login?error=password");
  let session;
  try {
    session = await signInWithPassword(email, password);
  } catch (error) {
    if (error instanceof ApiError && (error.status === 401 || error.status === 400)) redirect("/login?error=password");
    throw error;
  }
  await writeSessionToken(session.sessionToken, session.expiresAt);
  redirect(homePathForRole(session.user.role));
}
