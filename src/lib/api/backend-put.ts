import "server-only";
import { backendRequest } from "./backend-request";

export function backendPut<T>(path: string, token: string): Promise<T> {
  return backendRequest<T>(path, token, { method: "PUT" });
}
