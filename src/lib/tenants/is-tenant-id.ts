// Tenant ids end up in redirect paths, so only plain id characters are accepted.
const tenantIdPattern = /^[A-Za-z0-9_-]{1,128}$/;

export function isTenantId(value: unknown): value is string {
  return typeof value === "string" && tenantIdPattern.test(value);
}
