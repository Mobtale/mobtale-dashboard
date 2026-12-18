import type { FormValues } from "./form-values";

// Text fields only; files are dropped and Next's own $ACTION fields are left out.
export function readFormValues(formData: FormData): FormValues {
  const values: FormValues = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value !== "string" || key.startsWith("$ACTION")) continue;
    (values[key] ??= []).push(value);
  }
  return values;
}
