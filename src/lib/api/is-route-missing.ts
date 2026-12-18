import type { ApiError } from "./api-error";

// The API answers a route it never registered with a plain 404 and no error body.
export function isRouteMissing(error: ApiError): boolean {
  return error.status === 404 && error.code === "MALFORMED_RESPONSE";
}
