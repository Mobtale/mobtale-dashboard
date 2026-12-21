"use server";

import { redirect } from "next/navigation";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { setBrandCategory } from "@/lib/api/set-brand-category";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { isBrandCategory } from "@/lib/tenants/is-brand-category";
import { isTenantId } from "@/lib/tenants/is-tenant-id";

export async function setBrandCategoryFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin/brands");
  const brandId = formData.get("brandId");
  if (!isTenantId(brandId)) redirect(outcomePath("/admin/brands", { ok: false, code: "INVALID_BRAND" }));
  const category = formData.get("category");
  if (!isBrandCategory(category)) redirect(outcomePath("/admin/brands", { ok: false, code: "INVALID_CATEGORY" }));
  const outcome = await runBackendAction(() => setBrandCategory(token, brandId, category), "brandCategorySet");
  redirect(outcomePath("/admin/brands", outcome));
}
