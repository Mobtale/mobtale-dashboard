import { expect, it } from "vitest";
import { isSupportTopic } from "./is-support-topic";
import { ticketStatusPill } from "./ticket-status-pill";

it.each([
  ["integration", true],
  ["other", true],
  ["billing", false],
  [null, false],
])("topic %s → %s", (value, expected) => {
  expect(isSupportTopic(value)).toBe(expected);
});

it("labels every status", () => {
  expect(Object.keys(ticketStatusPill)).toEqual(["open", "answered", "closed"]);
});
