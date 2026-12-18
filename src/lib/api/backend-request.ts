import "server-only";
import { getConfig } from "../config/get-config";
import { ApiError } from "./api-error";
import type { BackendRequestOptions } from "./backend-request-options";
import { toApiError } from "./to-api-error";

// Server-only: the dashboard token never reaches browser code.
export async function backendRequest<T>(path: string, token: string, options: BackendRequestOptions): Promise<T> {
  const config = getConfig();
  const headers: Record<string, string> = { Authorization: `Bearer ${token}`, Accept: "application/json" };
  if (options.body !== undefined) headers["Content-Type"] = "application/json";
  let response: Response;
  try {
    response = await fetch(config.apiBaseUrl + path, {
      method: options.method,
      headers,
      ...(options.body !== undefined ? { body: JSON.stringify(options.body) } : {}),
      cache: "no-store",
      signal: AbortSignal.timeout(config.requestTimeoutMs),
    });
  } catch (cause) {
    throw new ApiError("NETWORK_ERROR", String(cause), 0);
  }
  if (!response.ok) throw await toApiError(response);
  return (await response.json()) as T;
}
