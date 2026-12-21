import { backendPost } from "./backend-post";
import type { DashboardSession } from "./types/dashboard-session";

export function signInWithPassword(email: string, password: string): Promise<DashboardSession> {
  return backendPost<DashboardSession>("/v1/auth/sign-in", "", { email, password });
}
