import { ApiError } from "./api-error";
import type { ErrorBody } from "./types/error-body";

export async function toApiError(response: Response): Promise<ApiError> {
  const body = (await response.json().catch(() => undefined)) as Partial<ErrorBody> | undefined;
  return new ApiError(
    body?.code ?? "MALFORMED_RESPONSE",
    body?.message ?? `HTTP ${response.status}`,
    response.status,
    body?.requestId,
  );
}
