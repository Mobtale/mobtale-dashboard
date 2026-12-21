// The cookie lasts as long as the dashboard allows, but never past the end of
// a backend session that expires sooner.
export function cookieMaxAge(configuredSeconds: number, expiresAt: string | undefined, now: Date): number {
  if (!expiresAt) return configuredSeconds;
  const left = Math.floor((Date.parse(expiresAt) - now.getTime()) / 1000);
  return Number.isFinite(left) ? Math.max(0, Math.min(configuredSeconds, left)) : configuredSeconds;
}
