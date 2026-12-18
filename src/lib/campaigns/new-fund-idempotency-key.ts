// One key per rendered form, so a double submit or a retry of the same form funds once.
export function newFundIdempotencyKey(randomUuid: () => string = () => crypto.randomUUID()): string {
  return `dash_fund_${randomUuid()}`;
}
