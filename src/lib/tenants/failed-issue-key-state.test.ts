import { expect, it } from "vitest";
import { failedIssueKeyState } from "./failed-issue-key-state";

it.each([
  [
    "INVALID_ENVIRONMENT",
    undefined,
    { status: "failed", notice: { tone: "danger", text: "Pick sandbox or live. (INVALID_ENVIRONMENT)" } },
  ],
  [
    "NOT_FOUND",
    "req_1",
    {
      status: "failed",
      notice: { tone: "danger", text: "That doesn't exist any more. Reload to check. (NOT_FOUND, request req_1)" },
    },
  ],
  ["not a code", undefined, { status: "failed", notice: { tone: "danger", text: "That didn't go through." } }],
])("%s → %j", (code, requestId, expected) => {
  expect(failedIssueKeyState(code, requestId)).toEqual(expected);
});
