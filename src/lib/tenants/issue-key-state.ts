import type { ActionNotice } from "../actions/action-notice";
import type { Environment } from "../api/types/environment";

// The secret lives only in this state on the page that issued it; it never goes in a URL.
export type IssueKeyState =
  | { status: "idle" }
  | { status: "issued"; secret: string; secretPrefix: string; environment: Environment }
  | { status: "failed"; notice: ActionNotice };
