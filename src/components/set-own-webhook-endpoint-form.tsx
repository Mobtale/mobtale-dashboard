"use client";

import { useActionState } from "react";
import { setOwnWebhookEndpointFromForm } from "@/app/(dashboard)/publisher/actions/set-own-webhook-endpoint-from-form";
import type { SecretOnceState } from "@/lib/actions/secret-once-state";
import { environments } from "@/lib/tenants/environments";
import { ConfirmField } from "./confirm-field";
import { SecretOnceNotice } from "./secret-once-notice";

const idle: SecretOnceState = { status: "idle" };

export function SetOwnWebhookEndpointForm() {
  const [state, formAction, pending] = useActionState(setOwnWebhookEndpointFromForm, idle);
  return (
    <form action={formAction} className="card form">
      <h2>Set webhook endpoint</h2>
      <p className="label">Where Mobtale tells your backend about credits and redemptions, for all of your apps.</p>
      <label htmlFor="webhookEnvironment">Environment</label>
      <select id="webhookEnvironment" name="environment" required>
        {environments.map((environment) => (
          <option key={environment} value={environment}>
            {environment}
          </option>
        ))}
      </select>
      <label htmlFor="webhookUrl">https address</label>
      <input id="webhookUrl" name="url" type="url" required placeholder="https://api.yourapp.example/mobtale" />
      <ConfirmField text="This replaces the current endpoint for this environment. Its old signing secret stops working, so update your backend with the new one." />
      <button type="submit" disabled={pending}>
        Set endpoint
      </button>
      <SecretOnceNotice state={state} />
    </form>
  );
}
