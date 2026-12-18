import { zoneOffsetMs } from "./zone-offset-ms";

const localPattern = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/;

// Reads a datetime-local value as wall-clock time in the zone. Undefined for a
// malformed value or a time the zone skips.
export function zonedLocalToIso(value: string, timeZone: string): string | undefined {
  const match = localPattern.exec(value);
  if (!match) return undefined;
  const [year, month, day, hour, minute] = match.slice(1).map(Number) as [number, number, number, number, number];
  if (hour > 23 || minute > 59) return undefined;
  const wallClock = Date.UTC(year, month - 1, day, hour, minute);
  const calendar = new Date(wallClock);
  if (calendar.getUTCMonth() !== month - 1 || calendar.getUTCDate() !== day) return undefined;
  const firstGuess = wallClock - zoneOffsetMs(wallClock, timeZone);
  const instant = wallClock - zoneOffsetMs(firstGuess, timeZone);
  if (instant + zoneOffsetMs(instant, timeZone) !== wallClock) return undefined;
  return new Date(instant).toISOString();
}
