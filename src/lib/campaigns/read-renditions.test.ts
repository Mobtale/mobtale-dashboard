import { expect, it } from "vitest";
import { readRenditions } from "./read-renditions";

const u = (h: number) => `https://cdn.example.com/${h}.mp4`;

it.each([
  [["480"], [u(480)], [{ heightPx: 480, url: u(480) }]],
  [
    ["480", "", "720"],
    [u(480), "", u(720)],
    [
      { heightPx: 480, url: u(480) },
      { heightPx: 720, url: u(720) },
    ],
  ],
  [[""], [""], undefined],
  [["480"], [""], undefined],
  [[""], [u(480)], undefined],
  [["480"], ["http://cdn.example.com/480.mp4"], undefined],
  [["480", "480"], [u(480), u(481)], undefined],
  [["0"], [u(0)], undefined],
  [["1", "2", "3", "4", "5", "6"], [u(1), u(2), u(3), u(4), u(5), u(6)], undefined],
])("%j %j → %j", (heights, urls, expected) => {
  expect(readRenditions(heights, urls)).toEqual(expected);
});
