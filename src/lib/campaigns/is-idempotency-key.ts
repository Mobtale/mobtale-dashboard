// Mirrors FundCampaignRequest.idempotencyKey (1 to 128 characters) in api/openapi.yaml.
const idempotencyKeyPattern = /^[A-Za-z0-9_-]{1,128}$/;

export function isIdempotencyKey(value: unknown): value is string {
  return typeof value === "string" && idempotencyKeyPattern.test(value);
}
