import { readActionNotice } from "../actions/read-action-notice";
import type { IssueKeyState } from "./issue-key-state";

export function failedIssueKeyState(code: string, requestId?: string): IssueKeyState {
  const notice = readActionNotice(requestId ? { error: code, requestId } : { error: code });
  return { status: "failed", notice: notice ?? { tone: "danger", text: "That didn't go through." } };
}
