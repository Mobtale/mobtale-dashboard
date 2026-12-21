// One decimal place, or a dash when there is nothing to divide by.
export function percentOf(part: number, whole: number): string {
  if (whole <= 0) return "—";
  return `${((part / whole) * 100).toFixed(1)}%`;
}
