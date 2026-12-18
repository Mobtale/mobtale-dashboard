import type { DashboardActor } from "../api/types/dashboard-actor";

export type SignedInActor = {
  actor: DashboardActor;
  token: string;
};
