import { ApiError } from "../api/api-error";
import type { ActionDone } from "./action-done";
import type { ActionOutcome } from "./action-outcome";

export async function runBackendAction(call: () => Promise<unknown>, done: ActionDone): Promise<ActionOutcome> {
  try {
    await call();
    return { ok: true, done };
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return error.requestId
      ? { ok: false, code: error.code, requestId: error.requestId }
      : { ok: false, code: error.code };
  }
}
