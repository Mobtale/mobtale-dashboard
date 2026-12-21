import { expect, it } from "vitest";
import { labelOf } from "./label-of";

it.each([
  ["video_poll", "Video poll"],
  ["brand_refund", "Brand refund"],
  ["running", "Running"],
  ["", ""],
])("labelOf(%s) = %s", (code, label) => {
  expect(labelOf(code)).toBe(label);
});
