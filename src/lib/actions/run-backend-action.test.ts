import { expect, it } from "vitest";
import { ApiError } from "../api/api-error";
import { runBackendAction } from "./run-backend-action";

it("reports what was done when the call succeeds", async () => {
  await expect(runBackendAction(async () => ({}), "funded")).resolves.toEqual({ ok: true, done: "funded" });
});

it("turns an API error into its code and request id", async () => {
  const call = () => Promise.reject(new ApiError("BUDGET_EXHAUSTED", "no budget", 409, "req_9"));
  await expect(runBackendAction(call, "approved")).resolves.toEqual({
    ok: false,
    code: "BUDGET_EXHAUSTED",
    requestId: "req_9",
  });
});

it("leaves out a missing request id", async () => {
  const call = () => Promise.reject(new ApiError("NETWORK_ERROR", "down", 0));
  await expect(runBackendAction(call, "stopped")).resolves.toEqual({ ok: false, code: "NETWORK_ERROR" });
});

it("rethrows anything that is not an API error", async () => {
  const boom = new Error("bug");
  await expect(runBackendAction(() => Promise.reject(boom), "ended")).rejects.toBe(boom);
});
