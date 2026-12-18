import { NextResponse, type NextRequest } from "next/server";
import { ApiError } from "@/lib/api/api-error";
import { exportEventSummaries } from "@/lib/api/export-event-summaries";
import { readSessionToken } from "@/lib/auth/read-session-token";
import { getConfig } from "@/lib/config/get-config";
import { displayTimeZone } from "@/lib/format/display-time-zone";
import { exportFileName } from "@/lib/reports/export-file-name";
import { readReportFilter } from "@/lib/reports/read-report-filter";

// Every role may export; the backend limits the rows to the caller's own, as on the page.
export async function GET(request: NextRequest) {
  const token = await readSessionToken();
  if (!token) return NextResponse.redirect(new URL("/login", request.url));
  const params = request.nextUrl.searchParams;
  const filter = readReportFilter(
    {
      from: params.get("from") ?? undefined,
      to: params.get("to") ?? undefined,
      environment: params.get("environment") ?? undefined,
    },
    new Date(),
    displayTimeZone,
    getConfig().reportDefaultDays,
  );
  try {
    const csv = await exportEventSummaries(token, filter);
    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${exportFileName(filter)}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    if (error.status === 401) return NextResponse.redirect(new URL("/login?expired=1", request.url));
    const reference = error.requestId ? `${error.code}, request ${error.requestId}` : error.code;
    return new NextResponse(`The export failed (${reference}).`, {
      status: error.status >= 400 ? error.status : 502,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  }
}
