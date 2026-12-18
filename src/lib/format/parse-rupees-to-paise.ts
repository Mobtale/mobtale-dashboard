// Parsed from the text, not via floats, so ₹0.29 is exactly 29 paise.
const rupeesPattern = /^(\d{1,11})(?:\.(\d{1,2}))?$/;

export function parseRupeesToPaise(input: string): number | undefined {
  const match = rupeesPattern.exec(input.trim().replace(/,/g, ""));
  if (!match) return undefined;
  const rupees = match[1] ?? "0";
  const fraction = (match[2] ?? "").padEnd(2, "0");
  const paise = Number(rupees + fraction);
  return paise > 0 ? paise : undefined;
}
