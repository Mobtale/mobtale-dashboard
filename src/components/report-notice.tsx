import type { ReactNode } from "react";
import type { ReportResult } from "@/lib/reports/report-result";
import { ActionNoticeBanner } from "./action-notice-banner";

// Renders a loaded report, or the notice that took its place.
export function ReportNotice<T>({ result, children }: { result: ReportResult<T>; children: (data: T) => ReactNode }) {
  if ("notice" in result) return <ActionNoticeBanner notice={result.notice} />;
  return <>{children(result.data)}</>;
}
