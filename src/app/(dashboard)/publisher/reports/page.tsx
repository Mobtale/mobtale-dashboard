import { ReportsView } from "@/components/reports-view";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { getConfig } from "@/lib/config/get-config";
import { displayTimeZone } from "@/lib/format/display-time-zone";
import { readReportFilter } from "@/lib/reports/read-report-filter";
import type { ReportSearchParams } from "@/lib/reports/report-search-params";

const path = "/publisher/reports";

export default async function PublisherReportsPage({ searchParams }: { searchParams: Promise<ReportSearchParams> }) {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, path);
  const filter = readReportFilter(await searchParams, new Date(), displayTimeZone, getConfig().reportDefaultDays);
  return <ReportsView path={path} token={token} filter={filter} />;
}
