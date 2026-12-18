import type { ActionNotice } from "./action-notice";

// A secret lives only in this state on the page that asked for it; it never goes in a URL.
export type SecretOnceState =
  | { status: "idle" }
  | { status: "shown"; secret: string; summary: string }
  | { status: "failed"; notice: ActionNotice };
