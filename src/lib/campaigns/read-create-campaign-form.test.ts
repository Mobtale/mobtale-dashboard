import { expect, it } from "vitest";
import { readCreateCampaignForm } from "./read-create-campaign-form";

const valid: [string, string][] = [
  ["brandId", "brd_1"],
  ["name", " Mango launch "],
  ["gigType", "video_poll"],
  ["priceRupees", "10"],
  ["rewardCredits", "4"],
  ["dailyBudgetRupees", ""],
  ["startsAt", "2026-12-20T10:00"],
  ["endsAt", ""],
  ["placementIds", "plc_1"],
  ["placementIds", "plc_2"],
  ["placementIds", "plc_1"],
  ["durationSeconds", "30"],
  ["thumbnailUrl", "https://cdn.example.com/t.jpg"],
  ["renditionHeightPx", "480"],
  ["renditionUrl", "https://cdn.example.com/480.mp4"],
  ["renditionHeightPx", ""],
  ["renditionUrl", ""],
  ["pollQuestion", "Which flavour?"],
  ["pollOptions", "Mango\nLime"],
  ["pollTimeLimitSeconds", ""],
];

function form(changes: Record<string, string | null> = {}): FormData {
  const data = new FormData();
  for (const [key, value] of valid) {
    if (key in changes) continue;
    data.append(key, value);
  }
  for (const [key, value] of Object.entries(changes)) {
    if (value !== null) data.append(key, value);
  }
  return data;
}

it("builds the request, reading times in the zone", () => {
  expect(readCreateCampaignForm(form(), "Asia/Kolkata")).toEqual({
    ok: true,
    request: {
      brandId: "brd_1",
      name: "Mango launch",
      gigType: "video_poll",
      pricePaise: 1000,
      rewardCredits: 4,
      startsAt: "2026-12-20T04:30:00.000Z",
      placementIds: ["plc_1", "plc_2"],
      creative: {
        durationMs: 30000,
        thumbnailUrl: "https://cdn.example.com/t.jpg",
        renditions: [{ heightPx: 480, url: "https://cdn.example.com/480.mp4" }],
      },
      poll: { question: "Which flavour?", options: ["Mango", "Lime"] },
    },
  });
});

it("adds the optional fields when given", () => {
  const check = readCreateCampaignForm(
    form({ dailyBudgetRupees: "500", endsAt: "2027-01-20T10:00", pollTimeLimitSeconds: "20" }),
    "Asia/Kolkata",
  );
  expect(check.ok && check.request).toMatchObject({
    dailyBudgetPaise: 50000,
    endsAt: "2027-01-20T04:30:00.000Z",
    poll: { timeLimitSeconds: 20 },
  });
});

it.each([
  [{ brandId: "../x" }, "INVALID_BRAND"],
  [{ name: "  " }, "INVALID_NAME"],
  [{ gigType: "quiz" }, "INVALID_GIG_TYPES"],
  [{ priceRupees: "0" }, "INVALID_PRICE"],
  [{ rewardCredits: "1.5" }, "INVALID_REWARD"],
  [{ dailyBudgetRupees: "lots" }, "INVALID_DAILY_BUDGET"],
  [{ startsAt: "" }, "INVALID_START"],
  [{ endsAt: "tomorrow" }, "INVALID_END"],
  [{ placementIds: null }, "INVALID_PLACEMENTS"],
  [{ placementIds: "plc/1" }, "INVALID_PLACEMENTS"],
  [{ durationSeconds: "0" }, "INVALID_CREATIVE"],
  [{ thumbnailUrl: "http://cdn.example.com/t.jpg" }, "INVALID_CREATIVE"],
  [{ renditionUrl: "ftp://x" }, "INVALID_CREATIVE"],
  [{ pollQuestion: "" }, "INVALID_POLL"],
  [{ pollOptions: "Mango" }, "INVALID_POLL"],
  [{ pollTimeLimitSeconds: "301" }, "INVALID_POLL"],
])("%j → %s", (changes, code) => {
  expect(readCreateCampaignForm(form(changes), "Asia/Kolkata")).toEqual({ ok: false, code });
});
