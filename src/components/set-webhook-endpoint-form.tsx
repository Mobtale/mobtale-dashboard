"use client";

import { useActionState } from "react";
import { setWebhookEndpointFromForm } from "@/app/(dashboard)/admin/actions/set-webhook-endpoint-from-form";
import type { SecretOnceState } from "@/lib/actions/secret-once-state";
import { environments } from "@/lib/tenants/environments";
import { ConfirmField } from "./confirm-field";
import { SecretOnceNotice } from "./secret-once-notice";

const idle: SecretOnceState = { status: "idle" };

export function SetWebhookEndpointForm({ publisherId }: { publisherId: string }) {
  const [state, formAction, pending] = useActionState(setWebhookEndpointFromForm, idle);
  return (
    <form action={formAction} className="card form">
      <h2>Set webhook endpoint</h2>
      <p className="label">Where Mobtale tells the publisher about credits and redemptions, for every app it has.</p>
      <input type="hidden" name="publisherId" value={publisherId} />
      <label htmlFor="webhookEnvironment">Environment</label>
      <select id="webhookEnvironment" name="environment" required>
        {environments.map((environment) => (
          <option key={environment} value={environment}>
            {environment}
          </option>
        ))}
      </select>
      <label htmlFor="webhookUrl">https address</label>
      <input id="webhookUrl" name="url" type="url" required placeholder="https://partner.example.com/mobtale" />
      <ConfirmField text="This replaces the current endpoint for this environment, and its old signing secret stops working." />
      <button type="submit" disabled={pending}>
        Set endpoint
      </button>
      <SecretOnceNotice state={state} />
    </form>
  );
}
