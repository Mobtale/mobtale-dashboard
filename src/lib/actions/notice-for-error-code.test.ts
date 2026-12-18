import { expect, it } from "vitest";
import { noticeForErrorCode } from "./notice-for-error-code";

it.each([
  ["INVALID_ENVIRONMENT", undefined, { tone: "danger", text: "Pick sandbox or live. (INVALID_ENVIRONMENT)" }],
  [
    "NOT_FOUND",
    "req_1",
    { tone: "danger", text: "That doesn't exist any more. Reload to check. (NOT_FOUND, request req_1)" },
  ],
  ["not a code", undefined, { tone: "danger", text: "That didn't go through." }],
])("%s → %j", (code, requestId, expected) => {
  expect(noticeForErrorCode(code, requestId)).toEqual(expected);
});
