"use server";

import { redirect } from "next/navigation";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { unblockDashboardBrand } from "@/lib/api/unblock-dashboard-brand";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { isTenantId } from "@/lib/tenants/is-tenant-id";

const blockedBrandsPath = "/publisher/blocked-brands";

export async function unblockOwnBrandFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, blockedBrandsPath);
  const brandId = formData.get("brandId");
  if (!isTenantId(brandId)) redirect(outcomePath(blockedBrandsPath, { ok: false, code: "INVALID_BRAND" }));
  const outcome = await runBackendAction(() => unblockDashboardBrand(token, brandId), "ownBrandUnblocked");
  redirect(outcomePath(blockedBrandsPath, outcome));
}
