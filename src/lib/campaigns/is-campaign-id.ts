// Campaign ids end up in redirect paths, so only plain id characters are accepted.
const campaignIdPattern = /^[A-Za-z0-9_-]{1,128}$/;

export function isCampaignId(value: unknown): value is string {
  return typeof value === "string" && campaignIdPattern.test(value);
}
