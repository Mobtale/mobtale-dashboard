"use server";

import { redirect } from "next/navigation";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { unblockBrand } from "@/lib/api/unblock-brand";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { isTenantId } from "@/lib/tenants/is-tenant-id";

export async function unblockBrandFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin/publishers");
  const publisherId = formData.get("publisherId");
  if (!isTenantId(publisherId)) redirect("/admin/publishers");
  const publisherPath = `/admin/publishers/${publisherId}`;
  const brandId = formData.get("brandId");
  if (!isTenantId(brandId)) redirect(outcomePath(publisherPath, { ok: false, code: "INVALID_BRAND" }));
  const outcome = await runBackendAction(() => unblockBrand(token, publisherId, brandId), "brandUnblocked");
  redirect(outcomePath(publisherPath, outcome));
}
