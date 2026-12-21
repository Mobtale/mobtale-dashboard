"use server";

import { redirect } from "next/navigation";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { blockDashboardCategory } from "@/lib/api/block-dashboard-category";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { isBrandCategory } from "@/lib/tenants/is-brand-category";

const categoriesPath = "/publisher/blocked-categories";

export async function blockOwnCategoryFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, categoriesPath);
  const category = formData.get("category");
  if (!isBrandCategory(category)) redirect(outcomePath(categoriesPath, { ok: false, code: "INVALID_CATEGORY" }));
  const outcome = await runBackendAction(() => blockDashboardCategory(token, category), "ownCategoryBlocked");
  redirect(outcomePath(categoriesPath, outcome));
}
