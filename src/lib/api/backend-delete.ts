import "server-only";
import { backendRequest } from "./backend-request";

export function backendDelete<T>(path: string, token: string): Promise<T> {
  return backendRequest<T>(path, token, { method: "DELETE" });
}
