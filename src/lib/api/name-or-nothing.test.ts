import { describe, expect, it } from "vitest";
import { ApiError } from "./api-error";
import { nameOrNothing } from "./name-or-nothing";

describe("nameOrNothing", () => {
  it("returns the name", async () => {
    await expect(nameOrNothing(Promise.resolve({ name: "Acme Foods" }))).resolves.toBe("Acme Foods");
  });

  it("returns nothing when the item or the route is missing", async () => {
    await expect(nameOrNothing(Promise.reject(new ApiError("NOT_FOUND", "gone", 404)))).resolves.toBeUndefined();
    await expect(
      nameOrNothing(Promise.reject(new ApiError("MALFORMED_RESPONSE", "no route", 404))),
    ).resolves.toBeUndefined();
  });

  it("passes on other failures", async () => {
    await expect(nameOrNothing(Promise.reject(new ApiError("INTERNAL", "boom", 500)))).rejects.toThrow("boom");
  });
});
