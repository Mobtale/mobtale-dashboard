import type { CreateDashboardUserRequest } from "../api/types/create-dashboard-user-request";

export type UserFormCheck = { ok: true; request: CreateDashboardUserRequest } | { ok: false; code: string };
