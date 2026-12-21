import { backendGet } from "./backend-get";
import type { TeamList } from "./types/team-list";

export function listTeam(token: string): Promise<TeamList> {
  return backendGet<TeamList>("/v1/dashboard/team", token);
}
