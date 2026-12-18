import { tenantNameMaxLength } from "./tenant-name-max-length";

export function readTenantName(value: FormDataEntryValue | null): string | undefined {
  if (typeof value !== "string") return undefined;
  const name = value.trim();
  return name.length > 0 && name.length <= tenantNameMaxLength ? name : undefined;
}
