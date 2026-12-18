import "server-only";
import { getConfig } from "../config/get-config";
import { ApiError } from "./api-error";
import { toApiError } from "./to-api-error";

// For routes that answer with a file, such as CSV. Errors are still JSON.
export async function backendGetText(path: string, token: string, accept: string): Promise<string> {
  const config = getConfig();
  let response: Response;
  try {
    response = await fetch(config.apiBaseUrl + path, {
      method: "GET",
      headers: { Authorization: `Bearer ${token}`, Accept: accept },
      cache: "no-store",
      signal: AbortSignal.timeout(config.requestTimeoutMs),
    });
  } catch (cause) {
    throw new ApiError("NETWORK_ERROR", String(cause), 0);
  }
  if (!response.ok) throw await toApiError(response);
  return response.text();
}
