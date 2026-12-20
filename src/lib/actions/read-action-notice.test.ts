import { expect, it } from "vitest";
import { readActionNotice } from "./read-action-notice";

it.each([
  [{}, undefined],
  [{ done: "funded" }, { tone: "success", text: "The campaign is funded." }],
  [
    { done: "keyRevoked" },
    { tone: "success", text: "The API key is revoked. Apps still using it get errors from now on." },
  ],
  [{ done: "ownBrandUnblocked" }, { tone: "success", text: "That brand's gigs can show in your apps again." }],
  [{ error: "INVALID_NAME" }, { tone: "danger", text: "Give a name of 1 to 120 characters. (INVALID_NAME)" }],
  [{ done: "toString" }, undefined],
  [{ done: "nonsense" }, undefined],
  [
    { error: "BUDGET_EXHAUSTED", requestId: "req_1" },
    {
      tone: "danger",
      text: "The budget doesn't cover one engagement. Fund the campaign first. (BUDGET_EXHAUSTED, request req_1)",
    },
  ],
  [{ error: "RATE_LIMITED" }, { tone: "danger", text: "That didn't go through. (RATE_LIMITED)" }],
  [
    { error: "NOT_CONFIRMED", requestId: "<b>x</b>" },
    { tone: "danger", text: "Tick the confirmation box first. (NOT_CONFIRMED)" },
  ],
  [{ error: "You were hacked" }, undefined],
  [{ error: "CONSTRUCTOR" }, { tone: "danger", text: "That didn't go through. (CONSTRUCTOR)" }],
])("%j → %j", (params, expected) => {
  expect(readActionNotice(params)).toEqual(expected);
});
