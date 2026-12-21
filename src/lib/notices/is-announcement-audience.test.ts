import { expect, it } from "vitest";
import { isAnnouncementAudience } from "./is-announcement-audience";

it.each([
  ["everyone", true],
  ["publishers", true],
  ["users", false],
  [null, false],
])("%s → %s", (value, expected) => {
  expect(isAnnouncementAudience(value)).toBe(expected);
});
