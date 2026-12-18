import { backendGet } from "./backend-get";
import type { EmergencyStopState } from "./types/emergency-stop-state";

export function getEmergencyStopState(token: string): Promise<EmergencyStopState> {
  return backendGet<EmergencyStopState>("/v1/admin/emergency-stop", token);
}
