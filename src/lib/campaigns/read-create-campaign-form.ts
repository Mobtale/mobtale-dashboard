import { parseRupeesToPaise } from "../format/parse-rupees-to-paise";
import { parseSecondsToMs } from "../format/parse-seconds-to-ms";
import { parseWholeNumber } from "../format/parse-whole-number";
import { zonedLocalToIso } from "../format/zoned-local-to-iso";
import { gigTypes } from "../tenants/gig-types";
import { isTenantId } from "../tenants/is-tenant-id";
import { readTenantName } from "../tenants/read-tenant-name";
import type { CampaignFormCheck } from "./campaign-form-check";
import { isHttpsUrl } from "./is-https-url";
import { pollQuestionMaxLength, pollTimeLimitMaxSeconds } from "./poll-limits";
import { readPollOptions } from "./read-poll-options";
import { readRenditions } from "./read-renditions";

const text = (formData: FormData, name: string) => {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
};
const texts = (formData: FormData, name: string) =>
  formData.getAll(name).map((value) => (typeof value === "string" ? value : ""));

// Checks the shape of the form; the backend still decides pricing, schedule and placement rules.
export function readCreateCampaignForm(formData: FormData, timeZone: string): CampaignFormCheck {
  const brandId = formData.get("brandId");
  if (!isTenantId(brandId)) return { ok: false, code: "INVALID_BRAND" };
  const name = readTenantName(formData.get("name"));
  if (name === undefined) return { ok: false, code: "INVALID_NAME" };
  const gigType = gigTypes.find((known) => known === formData.get("gigType"));
  if (gigType === undefined) return { ok: false, code: "INVALID_GIG_TYPES" };
  const pricePaise = parseRupeesToPaise(text(formData, "priceRupees"));
  if (pricePaise === undefined) return { ok: false, code: "INVALID_PRICE" };
  const rewardCredits = parseWholeNumber(text(formData, "rewardCredits"));
  if (rewardCredits === undefined) return { ok: false, code: "INVALID_REWARD" };
  const dailyBudgetText = text(formData, "dailyBudgetRupees");
  const dailyBudgetPaise = dailyBudgetText === "" ? undefined : parseRupeesToPaise(dailyBudgetText);
  if (dailyBudgetText !== "" && dailyBudgetPaise === undefined) return { ok: false, code: "INVALID_DAILY_BUDGET" };
  const startsAt = zonedLocalToIso(text(formData, "startsAt"), timeZone);
  if (startsAt === undefined) return { ok: false, code: "INVALID_START" };
  const endsText = text(formData, "endsAt");
  const endsAt = endsText === "" ? undefined : zonedLocalToIso(endsText, timeZone);
  if (endsText !== "" && endsAt === undefined) return { ok: false, code: "INVALID_END" };
  const placementIds = [...new Set(formData.getAll("placementIds"))];
  if (placementIds.length === 0 || !placementIds.every(isTenantId)) return { ok: false, code: "INVALID_PLACEMENTS" };
  const durationMs = parseSecondsToMs(text(formData, "durationSeconds"));
  const thumbnailUrl = text(formData, "thumbnailUrl");
  const renditions = readRenditions(texts(formData, "renditionHeightPx"), texts(formData, "renditionUrl"));
  if (durationMs === undefined || !isHttpsUrl(thumbnailUrl) || renditions === undefined) {
    return { ok: false, code: "INVALID_CREATIVE" };
  }
  const question = text(formData, "pollQuestion");
  const options = readPollOptions(text(formData, "pollOptions"));
  const timeLimitText = text(formData, "pollTimeLimitSeconds");
  const timeLimitSeconds = timeLimitText === "" ? undefined : parseWholeNumber(timeLimitText);
  if (
    question.length === 0 ||
    question.length > pollQuestionMaxLength ||
    options === undefined ||
    (timeLimitText !== "" && (timeLimitSeconds === undefined || timeLimitSeconds > pollTimeLimitMaxSeconds))
  ) {
    return { ok: false, code: "INVALID_POLL" };
  }
  return {
    ok: true,
    request: {
      brandId,
      name,
      gigType,
      pricePaise,
      rewardCredits,
      ...(dailyBudgetPaise !== undefined ? { dailyBudgetPaise } : {}),
      startsAt,
      ...(endsAt !== undefined ? { endsAt } : {}),
      placementIds,
      creative: { durationMs, thumbnailUrl, renditions },
      poll: { question, options, ...(timeLimitSeconds !== undefined ? { timeLimitSeconds } : {}) },
    },
  };
}
