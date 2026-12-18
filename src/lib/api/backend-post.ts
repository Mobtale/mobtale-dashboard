import "server-only";
import { backendRequest } from "./backend-request";

export function backendPost<T>(path: string, token: string, body?: unknown): Promise<T> {
  return backendRequest<T>(path, token, body === undefined ? { method: "POST" } : { method: "POST", body });
}
