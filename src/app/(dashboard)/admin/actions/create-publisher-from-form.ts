"use server";

import { redirect } from "next/navigation";
import { outcomePath } from "@/lib/actions/outcome-path";
import { runBackendAction } from "@/lib/actions/run-backend-action";
import { createPublisher } from "@/lib/api/create-publisher";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { readTenantName } from "@/lib/tenants/read-tenant-name";

export async function createPublisherFromForm(formData: FormData): Promise<void> {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin/publishers");
  const name = readTenantName(formData.get("name"));
  if (name === undefined) redirect(outcomePath("/admin/publishers", { ok: false, code: "INVALID_NAME" }));
  const outcome = await runBackendAction(() => createPublisher(token, { name }), "publisherCreated");
  redirect(outcomePath("/admin/publishers", outcome));
}
