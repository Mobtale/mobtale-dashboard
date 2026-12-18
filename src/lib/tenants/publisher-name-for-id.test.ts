import { expect, it } from "vitest";
import { publisherNameForId } from "./publisher-name-for-id";

const publishers = [{ publisherId: "pub_1", name: "Shoply", createdAt: "2026-12-18T00:00:00Z" }];

it.each([
  ["pub_1", "Shoply"],
  ["pub_2", "pub_2"],
])("%s → %s", (publisherId, expected) => {
  expect(publisherNameForId(publishers, publisherId)).toBe(expected);
});
