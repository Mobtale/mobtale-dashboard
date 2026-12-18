import { ActionNoticeBanner } from "@/components/action-notice-banner";
import { ClearStopForm } from "@/components/clear-stop-form";
import { StatCard } from "@/components/stat-card";
import { StopDeliveryForm } from "@/components/stop-delivery-form";
import type { ActionSearchParams } from "@/lib/actions/action-search-params";
import { readActionNotice } from "@/lib/actions/read-action-notice";
import { getEmergencyStopState } from "@/lib/api/get-emergency-stop-state";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { formatDateTime } from "@/lib/format/format-date-time";

export default async function AdminOverviewPage({ searchParams }: { searchParams: Promise<ActionSearchParams> }) {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin");
  const stop = await getEmergencyStopState(token);
  const notice = readActionNotice(await searchParams);

  return (
    <>
      <h1>Overview</h1>
      <ActionNoticeBanner notice={notice} />
      <div className="cards">
        <StatCard
          label="Gig delivery"
          value={stop.active ? "Stopped" : "Serving"}
          {...(stop.active ? { tone: "danger" as const } : {})}
        />
        {stop.latest && (
          <StatCard
            label={stop.active ? "Stopped since" : "Last stop cleared"}
            value={formatDateTime(stop.latest.clearedAt ?? stop.latest.startedAt)}
          />
        )}
      </div>
      {stop.active && stop.latest ? <ClearStopForm reason={stop.latest.reason} /> : <StopDeliveryForm />}
    </>
  );
}
