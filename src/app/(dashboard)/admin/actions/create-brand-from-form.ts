"use server";

import { redirect } from "next/navigation";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { createBrand } from "@/lib/api/create-brand";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { isBrandCategory } from "@/lib/tenants/is-brand-category";
import { readTenantName } from "@/lib/tenants/read-tenant-name";

export async function createBrandFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin/brands");
  const name = readTenantName(formData.get("name"));
  if (name === undefined) redirect(outcomePath("/admin/brands", { ok: false, code: "INVALID_NAME" }));
  const category = formData.get("category");
  if (!isBrandCategory(category)) redirect(outcomePath("/admin/brands", { ok: false, code: "INVALID_CATEGORY" }));
  const outcome = await runBackendAction(() => createBrand(token, { name, category }), "brandCreated");
  redirect(outcomePath("/admin/brands", outcome));
}
