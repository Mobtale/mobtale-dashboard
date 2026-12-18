import "server-only";
import { backendRequest } from "./backend-request";

export function backendGet<T>(path: string, token: string): Promise<T> {
  return backendRequest<T>(path, token, { method: "GET" });
}
