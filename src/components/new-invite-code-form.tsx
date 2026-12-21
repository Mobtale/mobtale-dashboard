"use client";

import { useActionState } from "react";
import { reinviteTeammateFromForm } from "@/app/(dashboard)/actions/reinvite-teammate-from-form";
import type { SecretOnceState } from "@/lib/actions/secret-once-state";
import { SecretOnceNotice } from "./secret-once-notice";

const idle: SecretOnceState = { status: "idle" };

export function NewInviteCodeForm({ userId }: { userId: string }) {
  const [state, formAction, pending] = useActionState(reinviteTeammateFromForm, idle);
  return (
    <form action={formAction}>
      <input type="hidden" name="userId" value={userId} />
      <button type="submit" className="quiet" disabled={pending}>
        New code
      </button>
      <SecretOnceNotice state={state} />
    </form>
  );
}
