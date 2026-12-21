import { expect, it } from "vitest";
import { roleLabel } from "./role-label";

it.each([
  ["super_admin", "Mobtale operations"],
  ["brand", "Brand account"],
  ["publisher", "Publisher account"],
] as const)("%s reads as %s", (role, label) => {
  expect(roleLabel(role)).toBe(label);
});
