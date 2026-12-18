import { expect, it } from "vitest";
import { isHttpsUrl } from "./is-https-url";

it.each([
  ["https://cdn.example.com/v/480.mp4", true],
  ["http://cdn.example.com/v.mp4", false],
  ["https://user:pass@example.com/", false],
  ["javascript:alert(1)", false],
  ["not a url", false],
  ["", false],
])("%j → %s", (text, expected) => {
  expect(isHttpsUrl(text)).toBe(expected);
});
