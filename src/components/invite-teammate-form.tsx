"use client";

import { useActionState } from "react";
import { inviteTeammateFromForm } from "@/app/(dashboard)/actions/invite-teammate-from-form";
import type { SecretOnceState } from "@/lib/actions/secret-once-state";
import { teamRoleHints, teamRoleLabels } from "@/lib/team/team-role-labels";
import { SecretOnceNotice } from "./secret-once-notice";

const idle: SecretOnceState = { status: "idle" };

export function InviteTeammateForm() {
  const [state, formAction, pending] = useActionState(inviteTeammateFromForm, idle);
  return (
    <form action={formAction} className="card form">
      <h2>Invite a teammate</h2>
      <p className="label">You get a one-time code to send them. They set their own password with it.</p>
      <label htmlFor="teammateName">Name</label>
      <input id="teammateName" name="name" required maxLength={100} />
      <label htmlFor="teammateEmail">Email</label>
      <input id="teammateEmail" name="email" type="email" required maxLength={254} />
      <label htmlFor="teammateRole">Role</label>
      <select id="teammateRole" name="teamRole" required defaultValue="editor">
        {Object.entries(teamRoleLabels).map(([role, label]) => (
          <option key={role} value={role}>
            {label}: {teamRoleHints[role as keyof typeof teamRoleHints]}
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
