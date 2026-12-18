import { backendPost } from "./backend-post";
import type { EmergencyStopState } from "./types/emergency-stop-state";
import type { StartEmergencyStopRequest } from "./types/start-emergency-stop-request";

export function startEmergencyStop(token: string, request: StartEmergencyStopRequest): Promise<EmergencyStopState> {
  return backendPost<EmergencyStopState>("/v1/admin/emergency-stop", token, request);
}
