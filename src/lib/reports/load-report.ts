import { noticeForApiError } from "../actions/notice-for-api-error";
import { ApiError } from "../api/api-error";
import { isRouteMissing } from "../api/is-route-missing";
import type { ReportResult } from "./report-result";

// A report the backend refuses, or does not serve yet, becomes a notice on the
// page so the other reports still show. Anything else is a real failure.
export async function loadReport<T>(load: () => Promise<T>): Promise<ReportResult<T>> {
  try {
    return { data: await load() };
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    if (isRouteMissing(error)) {
      return { notice: { tone: "danger", text: "This report is not available from the API yet." } };
    }
    return { notice: noticeForApiError(error) };
  }
}
