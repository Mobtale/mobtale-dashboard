import { expect, it } from "vitest";
import { cookieMaxAge } from "./cookie-max-age";

const now = new Date("2026-12-21T08:00:00Z");

it.each([
  [undefined, 43200],
  ["2026-12-21T09:00:00Z", 3600],
  ["2026-12-28T08:00:00Z", 43200],
  ["2026-12-21T07:00:00Z", 0],
  ["not a date", 43200],
])("%s → %d", (expiresAt, expected) => {
  expect(cookieMaxAge(43200, expiresAt, now)).toBe(expected);
});
