import { isTenantId } from "../tenants/is-tenant-id";
import { dashboardRoles } from "./dashboard-roles";
import type { UserFormCheck } from "./user-form-check";
import { userNameMaxLength } from "./user-name-max-length";

// A brand user names a brand, a publisher user a publisher, a Super Admin neither.
export function readCreateUserForm(formData: FormData): UserFormCheck {
  const rawName = formData.get("name");
  const name = typeof rawName === "string" ? rawName.trim() : "";
  if (name.length === 0 || name.length > userNameMaxLength) return { ok: false, code: "INVALID_USER_NAME" };
  const role = dashboardRoles.find((known) => known === formData.get("role"));
  if (role === undefined) return { ok: false, code: "INVALID_ROLE" };
  if (role === "brand") {
    const brandId = formData.get("brandId");
    return isTenantId(brandId) ? { ok: true, request: { name, role, brandId } } : { ok: false, code: "INVALID_BRAND" };
  }
  if (role === "publisher") {
    const publisherId = formData.get("publisherId");
    return isTenantId(publisherId)
      ? { ok: true, request: { name, role, publisherId } }
      : { ok: false, code: "INVALID_PUBLISHER" };
  }
  return { ok: true, request: { name, role } };
}
