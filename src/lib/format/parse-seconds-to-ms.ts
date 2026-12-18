const secondsPattern = /^(\d{1,6})(?:\.(\d{1,3}))?$/;

// Seconds with up to three decimals, as whole milliseconds without floating point.
export function parseSecondsToMs(text: string): number | undefined {
  const match = secondsPattern.exec(text.trim());
  if (!match) return undefined;
  const ms = Number(match[1]) * 1000 + Number((match[2] ?? "").padEnd(3, "0"));
  return ms > 0 ? ms : undefined;
}
