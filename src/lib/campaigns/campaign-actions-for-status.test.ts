import { expect, it } from "vitest";
import { campaignActionsForStatus } from "./campaign-actions-for-status";

it.each([
  ["draft", ["approve", "end"]],
  ["active", ["pause", "end"]],
  ["paused", ["resume", "end"]],
  ["ended", []],
] as const)("%s allows %j", (status, expected) => {
  expect(campaignActionsForStatus(status)).toEqual(expected);
});
