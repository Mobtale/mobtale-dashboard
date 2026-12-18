import "server-only";
import { getConfig } from "../config/get-config";
import { ApiError } from "./api-error";
import { toApiError } from "./to-api-error";

// Server-only: the dashboard token never reaches browser code.
export async function backendGet<T>(path: string, token: string): Promise<T> {
  const config = getConfig();
  let response: Response;
  try {
    response = await fetch(config.apiBaseUrl + path, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(config.requestTimeoutMs),
    });
  } catch (cause) {
    throw new ApiError("NETWORK_ERROR", String(cause), 0);
  }
  if (!response.ok) throw await toApiError(response);
  return (await response.json()) as T;
}
