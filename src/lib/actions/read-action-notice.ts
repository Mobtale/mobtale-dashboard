import type { ActionDone } from "./action-done";
import type { ActionNotice } from "./action-notice";
import type { ActionSearchParams } from "./action-search-params";

const doneMessages: Record<ActionDone, string> = {
  stopped: "Gig delivery is stopped.",
  cleared: "Gig delivery is on again.",
  funded: "The campaign is funded.",
  approved: "The campaign is approved and can serve.",
  paused: "The campaign is paused.",
  resumed: "The campaign is serving again.",
  ended: "The campaign has ended and what was left of its budget went back to the brand.",
};

const errorHints: Record<string, string> = {
  NOT_CONFIRMED: "Tick the confirmation box first.",
  INVALID_AMOUNT: "Enter an amount in rupees, with at most two decimals.",
  INVALID_REASON: "Give a reason of up to 500 characters.",
  NETWORK_ERROR: "The API didn't answer. Nothing may have changed; reload to check.",
  AUDIT_UNAVAILABLE: "The audit log is down, so nothing changed. Try again shortly.",
  CAMPAIGN_STATE_CONFLICT: "The campaign's status doesn't allow that. Reload to see where it stands.",
  BUDGET_EXHAUSTED: "The budget doesn't cover one engagement. Fund the campaign first.",
  IDEMPOTENCY_CONFLICT: "This form was already used with another amount. Reload to fund again.",
  FORBIDDEN: "Your role can't do that.",
  NOT_FOUND: "That campaign doesn't exist.",
};

// The query string is user-editable, so only well-formed codes and ids are shown.
const codePattern = /^[A-Z_]{1,64}$/;
const requestIdPattern = /^[A-Za-z0-9_-]{1,64}$/;

export function readActionNotice(params: ActionSearchParams): ActionNotice | undefined {
  if (params.done && Object.hasOwn(doneMessages, params.done)) {
    return { tone: "success", text: doneMessages[params.done as ActionDone] };
  }
  if (!params.error || !codePattern.test(params.error)) return undefined;
  const hint =
    (Object.hasOwn(errorHints, params.error) ? errorHints[params.error] : undefined) ?? "That didn't go through.";
  const request = params.requestId && requestIdPattern.test(params.requestId) ? `, request ${params.requestId}` : "";
  return { tone: "danger", text: `${hint} (${params.error}${request})` };
}
