import { expect, it } from "vitest";
import { ApiError } from "../api/api-error";
import { noticeForApiError } from "./notice-for-api-error";

it.each([
  [
    new ApiError("INVALID_REQUEST", "campaigns: price and reward must be above 0", 400, "req_1"),
    { tone: "danger", text: "Price and reward must be above 0. (INVALID_REQUEST, request req_1)" },
  ],
  [new ApiError("INVALID_REQUEST", "", 400), { tone: "danger", text: "That didn't go through. (INVALID_REQUEST)" }],
  [
    new ApiError("NOT_FOUND", "campaigns: brand not found", 404),
    { tone: "danger", text: "That doesn't exist any more. Reload to check. (NOT_FOUND)" },
  ],
])("%s → %j", (error, expected) => {
  expect(noticeForApiError(error)).toEqual(expected);
});
