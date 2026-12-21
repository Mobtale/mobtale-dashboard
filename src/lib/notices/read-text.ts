// A trimmed form text of 1 to max characters, or undefined.
export function readText(value: FormDataEntryValue | null, max: number): string | undefined {
  if (typeof value !== "string") return undefined;
  const text = value.trim();
  return text.length > 0 && [...text].length <= max ? text : undefined;
}
