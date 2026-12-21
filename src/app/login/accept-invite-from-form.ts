"use server";

import { redirect } from "next/navigation";
import { ApiError } from "@/lib/api/api-error";
import { acceptInvite } from "@/lib/api/accept-invite";
import { writeSessionToken } from "@/lib/auth/write-session-token";
import { homePathForRole } from "@/lib/roles/home-path-for-role";

export async function acceptInviteFromForm(formData: FormData): Promise<void> {
  const email = String(formData.get("email") ?? "");
  const code = String(formData.get("inviteCode") ?? "");
  const password = String(formData.get("password") ?? "");
  if (password !== String(formData.get("confirmPassword") ?? "")) redirect("/login/invite?error=mismatch");
  if ([...password].length < 10 || [...password].length > 128) redirect("/login/invite?error=password");
  let session;
  try {
    session = await acceptInvite(email, code, password);
  } catch (error) {
    if (error instanceof ApiError && error.status === 400) redirect("/login/invite?error=password");
    if (error instanceof ApiError && error.status === 401) redirect("/login/invite?error=invite");
    throw error;
  }
  await writeSessionToken(session.sessionToken, session.expiresAt);
  redirect(homePathForRole(session.user.role));
}
