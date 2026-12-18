"use client";

import { useActionState } from "react";
import { issueApiCredentialFromForm } from "@/app/(dashboard)/admin/actions/issue-api-credential-from-form";
import { environments } from "@/lib/tenants/environments";
import type { IssueKeyState } from "@/lib/tenants/issue-key-state";
import { ActionNoticeBanner } from "./action-notice-banner";

const idle: IssueKeyState = { status: "idle" };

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
      {state.status === "failed" && <ActionNoticeBanner notice={state.notice} />}
      {state.status === "issued" && (
        <div role="status" className="notice success">
          <p>New {state.environment} key. Copy it now: it is shown only once and Mobtale keeps only its hash.</p>
          <input readOnly value={state.secret} aria-label="New API key" onFocus={(event) => event.target.select()} />
        </div>
      )}
    </form>
  );
}
