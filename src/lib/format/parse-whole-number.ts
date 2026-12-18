const wholeNumberPattern = /^\d{1,12}$/;

// A positive whole number, or undefined.
export function parseWholeNumber(text: string): number | undefined {
  const trimmed = text.trim();
  if (!wholeNumberPattern.test(trimmed)) return undefined;
  const value = Number(trimmed);
  return value > 0 ? value : undefined;
}
