import { backendPost } from "./backend-post";
import type { DashboardSession } from "./types/dashboard-session";

export function acceptInvite(email: string, inviteCode: string, password: string): Promise<DashboardSession> {
  return backendPost<DashboardSession>("/v1/auth/accept-invite", "", { email, inviteCode, password });
}
