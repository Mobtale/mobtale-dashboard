import type { ActionOutcome } from "./action-outcome";

export function outcomePath(basePath: string, outcome: ActionOutcome): string {
  const params = new URLSearchParams();
  if (outcome.ok) {
    params.set("done", outcome.done);
  } else {
    params.set("error", outcome.code);
    if (outcome.requestId) params.set("requestId", outcome.requestId);
  }
  return `${basePath}${basePath.includes("?") ? "&" : "?"}${params.toString()}`;
}
