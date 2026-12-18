export function isConfirmed(formData: FormData): boolean {
  return formData.get("confirmed") === "on";
}
