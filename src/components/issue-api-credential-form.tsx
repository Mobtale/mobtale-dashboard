"use client";

import { useActionState } from "react";
import { issueApiCredentialFromForm } from "@/app/(dashboard)/admin/actions/issue-api-credential-from-form";
import type { SecretOnceState } from "@/lib/actions/secret-once-state";
import { environments } from "@/lib/tenants/environments";
import { SecretOnceNotice } from "./secret-once-notice";

const idle: SecretOnceState = { status: "idle" };

export function IssueApiCredentialForm({ appId }: { appId: string }) {
  const [state, formAction, pending] = useActionState(issueApiCredentialFromForm, idle);
  return (
    <form action={formAction} className="card form">
      <h2>Issue an API key</h2>
      <p className="label">The partner's server uses it to start SDK sessions.</p>
      <input type="hidden" name="appId" value={appId} />
      <label htmlFor="environment">Environment</label>
      <select id="environment" name="environment" required>
        {environments.map((environment) => (
          <option key={environment} value={environment}>
            {environment}
          </option>
        ))}
      </select>
      <button type="submit" disabled={pending}>
        Issue key
      </button>
      <SecretOnceNotice state={state} />
    </form>
  );
}
