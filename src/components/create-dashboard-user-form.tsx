"use client";

import { useActionState } from "react";
import { createDashboardUserFromForm } from "@/app/(dashboard)/admin/actions/create-dashboard-user-from-form";
import type { SecretOnceState } from "@/lib/actions/secret-once-state";
import type { AdminBrand } from "@/lib/api/types/admin-brand";
import type { Publisher } from "@/lib/api/types/publisher";
import { dashboardRoleLabels } from "@/lib/users/dashboard-role-labels";
import { dashboardRoles } from "@/lib/users/dashboard-roles";
import { userNameMaxLength } from "@/lib/users/user-name-max-length";
import { SecretOnceNotice } from "./secret-once-notice";

const idle: SecretOnceState = { status: "idle" };

export function CreateDashboardUserForm({ brands, publishers }: { brands: AdminBrand[]; publishers: Publisher[] }) {
  const [state, formAction, pending] = useActionState(createDashboardUserFromForm, idle);
  return (
    <form action={formAction} className="card form">
      <h2>Add a token user</h2>
      <p className="label">
        For scripts and testing: a long-lived token instead of a password. A brand user sees only its brand, a publisher
        user only its publisher.
      </p>
      <label htmlFor="userName">Name</label>
      <input id="userName" name="name" required maxLength={userNameMaxLength} />
      <label htmlFor="role">Role</label>
      <select id="role" name="role" required>
        {dashboardRoles.map((role) => (
          <option key={role} value={role}>
            {dashboardRoleLabels[role]}
          </option>
        ))}
      </select>
      <label htmlFor="userBrandId">Brand, for a brand user</label>
      <select id="userBrandId" name="brandId">
        <option value="">None</option>
        {brands.map((brand) => (
          <option key={brand.brandId} value={brand.brandId}>
            {brand.name}
          </option>
        ))}
      </select>
      <label htmlFor="userPublisherId">Publisher, for a publisher user</label>
      <select id="userPublisherId" name="publisherId">
        <option value="">None</option>
        {publishers.map((publisher) => (
          <option key={publisher.publisherId} value={publisher.publisherId}>
            {publisher.name}
          </option>
        ))}
      </select>
      <button type="submit" disabled={pending}>
        Add user
      </button>
      <SecretOnceNotice state={state} />
    </form>
  );
}
