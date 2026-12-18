import { backendPost } from "./backend-post";
import type { EmergencyStopState } from "./types/emergency-stop-state";

export function clearEmergencyStop(token: string): Promise<EmergencyStopState> {
  return backendPost<EmergencyStopState>("/v1/admin/emergency-stop/clear", token);
}
