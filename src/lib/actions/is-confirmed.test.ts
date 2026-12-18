import { expect, it } from "vitest";
import { isConfirmed } from "./is-confirmed";

function form(entries: Record<string, string>): FormData {
  const data = new FormData();
  for (const [key, value] of Object.entries(entries)) data.set(key, value);
  return data;
}

it.each([
  [{ confirmed: "on" }, true],
  [{ confirmed: "yes" }, false],
  [{}, false],
])("%j → %s", (entries, expected) => {
  expect(isConfirmed(form(entries))).toBe(expected);
});
