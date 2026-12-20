import { describe, expect, it } from "vitest";
import { nameOrId } from "./name-or-id";

describe("nameOrId", () => {
  it.each([
    ["Acme summer poll", "cmp_1", "Acme summer poll"],
    ["", "cmp_1", "cmp_1"],
    ["   ", "cmp_1", "cmp_1"],
    [undefined, "app_1", "app_1"],
  ] as const)("%s / %s → %s", (name, id, expected) => {
    expect(nameOrId(name, id)).toBe(expected);
  });
});
