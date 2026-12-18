import { expect, it } from "vitest";
import { ApiError } from "./api-error";
import { isRouteMissing } from "./is-route-missing";

it.each([
  [new ApiError("MALFORMED_RESPONSE", "HTTP 404", 404), true],
  [new ApiError("NOT_FOUND", "publisher not found", 404), false],
  [new ApiError("MALFORMED_RESPONSE", "HTTP 502", 502), false],
])("%o → %s", (error, expected) => {
  expect(isRouteMissing(error)).toBe(expected);
});
