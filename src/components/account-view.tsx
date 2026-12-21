import { changePasswordFromForm } from "@/app/(dashboard)/actions/change-password-from-form";
import type { ActionSearchParams } from "@/lib/actions/action-search-params";
import { readActionNotice } from "@/lib/actions/read-action-notice";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { roleBasePath } from "@/lib/roles/role-base-path";
import { roleLabel } from "@/lib/roles/role-label";
import { teamRoleLabels } from "@/lib/team/team-role-labels";
import { ActionNoticeBanner } from "./action-notice-banner";
import { PageHead } from "./page-head";

export async function AccountView({ searchParams }: { searchParams: Promise<ActionSearchParams> }) {
  const { actor } = await requireSignedInActor();
  requirePathAccess(actor.role, `${roleBasePath(actor.role)}/account`);
  return (
    <>
      <PageHead
        title="Account"
        description={`${actor.name} · ${roleLabel(actor.role)}${actor.role === "super_admin" ? "" : ` · ${teamRoleLabels[actor.teamRole]}`}`}
      />
      <ActionNoticeBanner notice={readActionNotice(await searchParams)} />
      <form action={changePasswordFromForm} className="card form">
        <h2>Change your password</h2>
        <p className="label">You stay signed in here; every other device is signed out.</p>
        <label htmlFor="currentPassword">Current password</label>
        <input id="currentPassword" name="currentPassword" type="password" autoComplete="current-password" required />
        <label htmlFor="newPassword">New password</label>
        <input
          id="newPassword"
          name="newPassword"
          type="password"
          autoComplete="new-password"
          minLength={10}
          maxLength={128}
          required
        />
        <label htmlFor="confirmPassword">The new password again</label>
        <input id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" required />
        <button type="submit">Change password</button>
      </form>
    </>
  );
}
