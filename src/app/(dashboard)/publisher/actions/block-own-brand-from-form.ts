"use server";

import { redirect } from "next/navigation";
import { isConfirmed } from "@/lib/actions/is-confirmed";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { blockDashboardBrand } from "@/lib/api/block-dashboard-brand";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { isTenantId } from "@/lib/tenants/is-tenant-id";

const blockedBrandsPath = "/publisher/blocked-brands";

export async function blockOwnBrandFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, blockedBrandsPath);
  const brandId = formData.get("brandId");
  if (!isTenantId(brandId)) redirect(outcomePath(blockedBrandsPath, { ok: false, code: "INVALID_BRAND" }));
  if (!isConfirmed(formData)) redirect(outcomePath(blockedBrandsPath, { ok: false, code: "NOT_CONFIRMED" }));
  const outcome = await runBackendAction(() => blockDashboardBrand(token, brandId), "ownBrandBlocked");
  redirect(outcomePath(blockedBrandsPath, outcome));
}
