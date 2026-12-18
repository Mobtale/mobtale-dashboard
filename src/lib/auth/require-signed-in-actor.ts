import "server-only";
import { redirect } from "next/navigation";
import { ApiError } from "../api/api-error";
import { getDashboardMe } from "../api/get-dashboard-me";
import { readSessionToken } from "./read-session-token";
import type { SignedInActor } from "./signed-in-actor";

export async function requireSignedInActor(): Promise<SignedInActor> {
  const token = await readSessionToken();
  if (!token) redirect("/login");
  try {
    return { actor: await getDashboardMe(token), token };
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) redirect("/login?expired=1");
    throw error;
  }
}
