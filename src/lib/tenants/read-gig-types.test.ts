import { expect, it } from "vitest";
import { readGigTypes } from "./read-gig-types";

it.each([
  [["video_poll"], ["video_poll"]],
  [["video_poll", "video_poll"], ["video_poll"]],
  [[], undefined],
  [["quiz"], undefined],
  [["video_poll", "quiz"], undefined],
])("%j → %j", (values, expected) => {
  expect(readGigTypes(values)).toEqual(expected);
});
