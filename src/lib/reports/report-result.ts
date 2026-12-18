import type { ActionNotice } from "../actions/action-notice";

export type ReportResult<T> = { data: T } | { notice: ActionNotice };
