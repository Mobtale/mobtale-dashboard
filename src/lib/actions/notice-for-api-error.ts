import type { ApiError } from "../api/api-error";
import type { ActionNotice } from "./action-notice";
import { noticeForErrorCode } from "./notice-for-error-code";

const messageMaxLength = 300;

// INVALID_REQUEST carries the backend's reason, which is the useful part; other codes use the usual hint.
export function noticeForApiError(error: ApiError): ActionNotice {
  const notice = noticeForErrorCode(error.code, error.requestId);
  const reason = error.message
    .replace(/^[a-z]+: /, "")
    .trim()
    .slice(0, messageMaxLength);
  if (error.code !== "INVALID_REQUEST" || reason === "") return notice;
  const reference = error.requestId ? `${error.code}, request ${error.requestId}` : error.code;
  return { tone: "danger", text: `${reason.charAt(0).toUpperCase()}${reason.slice(1)}. (${reference})` };
}
