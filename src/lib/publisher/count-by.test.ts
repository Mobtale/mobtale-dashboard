import { expect, it } from "vitest";
import { countBy } from "./count-by";

it("adds up counts per key in first-seen order", () => {
  const rows = [
    { campaign: "b", name: "Bravo", starts: 2, verified: 1 },
    { campaign: "a", name: "Alpha", starts: 5, verified: 3 },
    { campaign: "b", name: "Bravo", starts: 1, verified: 1 },
  ];
  const groups = countBy(
    rows,
    (row) => row.campaign,
    (row) => ({ starts: row.starts, verified: row.verified }),
  );
  expect(groups.map((group) => [group.key, group.first.name, group.counts])).toEqual([
    ["b", "Bravo", { starts: 3, verified: 2 }],
    ["a", "Alpha", { starts: 5, verified: 3 }],
  ]);
});
