import { requirePathAccess } from "@/lib/auth/require-path-access";
import { StatCard } from "@/components/stat-card";
import { getEmergencyStopState } from "@/lib/api/get-emergency-stop-state";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { formatDateTime } from "@/lib/format/format-date-time";

export default async function AdminOverviewPage() {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin");
  const stop = await getEmergencyStopState(token);

  return (
    <>
      <h1>Overview</h1>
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
    </>
  );
}
