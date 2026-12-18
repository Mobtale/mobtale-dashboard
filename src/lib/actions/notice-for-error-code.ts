import type { ActionNotice } from "./action-notice";
import { readActionNotice } from "./read-action-notice";

export function noticeForErrorCode(code: string, requestId?: string): ActionNotice {
  const notice = readActionNotice(requestId ? { error: code, requestId } : { error: code });
  return notice ?? { tone: "danger", text: "That didn't go through." };
}
