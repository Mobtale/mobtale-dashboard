"use client";

import { useActionState } from "react";
import { inviteDashboardUserFromForm } from "@/app/(dashboard)/admin/actions/invite-dashboard-user-from-form";
import type { SecretOnceState } from "@/lib/actions/secret-once-state";
import type { AdminBrand } from "@/lib/api/types/admin-brand";
import type { Publisher } from "@/lib/api/types/publisher";
import { dashboardRoleLabels } from "@/lib/users/dashboard-role-labels";
import { dashboardRoles } from "@/lib/users/dashboard-roles";
import { userNameMaxLength } from "@/lib/users/user-name-max-length";
import { SecretOnceNotice } from "./secret-once-notice";

const idle: SecretOnceState = { status: "idle" };

export function InviteDashboardUserForm({ brands, publishers }: { brands: AdminBrand[]; publishers: Publisher[] }) {
  const [state, formAction, pending] = useActionState(inviteDashboardUserFromForm, idle);
  return (
    <form action={formAction} className="card form">
      <h2>Invite by email</h2>
      <p className="label">
        Usually a brand's or publisher's first owner, who then invites their own team. They set a password with the
        one-time code.
      </p>
      <label htmlFor="inviteName">Name</label>
      <input id="inviteName" name="name" required maxLength={userNameMaxLength} />
      <label htmlFor="inviteEmail">Email</label>
      <input id="inviteEmail" name="email" type="email" required maxLength={254} />
      <label htmlFor="inviteRole">Role</label>
      <select id="inviteRole" name="role" required defaultValue="publisher">
        {dashboardRoles.map((role) => (
          <option key={role} value={role}>
            {dashboardRoleLabels[role]}
          </option>
        ))}
      </select>
      <label htmlFor="inviteBrandId">Brand, for a brand user</label>
      <select id="inviteBrandId" name="brandId">
        <option value="">None</option>
        {brands.map((brand) => (
          <option key={brand.brandId} value={brand.brandId}>
            {brand.name}
          </option>
        ))}
      </select>
      <label htmlFor="invitePublisherId">Publisher, for a publisher user</label>
      <select id="invitePublisherId" name="publisherId">
        <option value="">None</option>
        {publishers.map((publisher) => (
          <option key={publisher.publisherId} value={publisher.publisherId}>
            {publisher.name}
          </option>
        ))}
      </select>
      <button type="submit" disabled={pending}>
        Invite
      </button>
      <SecretOnceNotice state={state} />
    </form>
  );
}
