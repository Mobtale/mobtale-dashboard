import type { FormValues } from "./form-values";

export function firstValue(values: FormValues, key: string): string {
  return values[key]?.[0] ?? "";
}
