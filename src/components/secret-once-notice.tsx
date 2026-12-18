"use client";

import type { SecretOnceState } from "@/lib/actions/secret-once-state";
import { ActionNoticeBanner } from "./action-notice-banner";

export function SecretOnceNotice({ state }: { state: SecretOnceState }) {
  if (state.status === "failed") return <ActionNoticeBanner notice={state.notice} />;
  if (state.status !== "shown") return null;
  return (
    <div role="status" className="notice success form">
      <p>{state.summary}. Copy it now: this page shows it only once.</p>
      <input readOnly value={state.secret} aria-label={state.summary} onFocus={(event) => event.target.select()} />
    </div>
  );
}
