import { expect, it } from "vitest";
import { readPollOptions } from "./read-poll-options";

it.each([
  ["Yes\nNo", ["Yes", "No"]],
  [" Yes \r\n\n No \n", ["Yes", "No"]],
  ["Only one", undefined],
  ["Yes\nYes", undefined],
  ["a\nb\nc\nd\ne\nf\ng", undefined],
  [`ok\n${"x".repeat(81)}`, undefined],
  ["", undefined],
])("%j → %j", (text, expected) => {
  expect(readPollOptions(text)).toEqual(expected);
});
