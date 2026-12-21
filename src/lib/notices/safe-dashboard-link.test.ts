import { expect, it } from "vitest";
import { safeDashboardLink } from "./safe-dashboard-link";

it.each([
  ["/publisher/campaigns?phase=paused", "/publisher/campaigns?phase=paused"],
  ["//evil.example/x", undefined],
  ["https://evil.example", undefined],
  ["/\\evil.example", undefined],
  ["", undefined],
  [undefined, undefined],
])("%s → %s", (link, expected) => {
  expect(safeDashboardLink(link)).toBe(expected);
});
