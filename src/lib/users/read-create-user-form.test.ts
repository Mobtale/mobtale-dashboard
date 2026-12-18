import { expect, it } from "vitest";
import { readCreateUserForm } from "./read-create-user-form";

function form(fields: Record<string, string>): FormData {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) data.append(key, value);
  return data;
}

it.each([
  [
    { name: " Asha ", role: "super_admin", brandId: "brd_1" },
    { ok: true, request: { name: "Asha", role: "super_admin" } },
  ],
  [
    { name: "Acme ops", role: "brand", brandId: "brd_1", publisherId: "pub_1" },
    { ok: true, request: { name: "Acme ops", role: "brand", brandId: "brd_1" } },
  ],
  [
    { name: "Shoply ops", role: "publisher", publisherId: "pub_1" },
    { ok: true, request: { name: "Shoply ops", role: "publisher", publisherId: "pub_1" } },
  ],
  [
    { name: "", role: "brand", brandId: "brd_1" },
    { ok: false, code: "INVALID_USER_NAME" },
  ],
  [
    { name: "x".repeat(101), role: "super_admin" },
    { ok: false, code: "INVALID_USER_NAME" },
  ],
  [
    { name: "Asha", role: "owner" },
    { ok: false, code: "INVALID_ROLE" },
  ],
  [
    { name: "Asha", role: "brand" },
    { ok: false, code: "INVALID_BRAND" },
  ],
  [
    { name: "Asha", role: "publisher", publisherId: "pub/1" },
    { ok: false, code: "INVALID_PUBLISHER" },
  ],
])("%j → %j", (fields, expected) => {
  expect(readCreateUserForm(form(fields))).toEqual(expected);
});
