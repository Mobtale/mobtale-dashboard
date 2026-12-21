import type { DashboardApp } from "@/lib/api/types/dashboard-app";
import { formatCount } from "@/lib/format/format-count";
import { formatPaise } from "@/lib/format/format-paise";
import { percentOf } from "@/lib/format/percent-of";
import { PlacementPauseForm } from "./placement-pause-form";
import { PlacementStatePill } from "./placement-state-pill";
import { labelOf } from "@/lib/publisher/label-of";
import type { PlacementStats } from "@/lib/publisher/placement-stats";

export function PublisherPlacementsTable({
  apps,
  stats,
}: {
  apps: DashboardApp[];
  stats: Map<string, PlacementStats> | undefined;
}) {
  const placements = apps.flatMap((app) => app.placements.map((placement) => ({ app, placement })));
  if (placements.length === 0) return <p className="label">No placements yet.</p>;
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Placement</th>
            <th>Application</th>
            <th>Gig types</th>
            <th>Status</th>
            <th>Ad requests</th>
            <th>Fill rate</th>
            <th>Gigs served</th>
            <th>Verified</th>
            <th>Your earnings</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {placements.map(({ app, placement }) => {
            const s = stats?.get(placement.placementId);
            return (
              <tr key={placement.placementId}>
                <td>
                  <strong>{placement.name}</strong>
                  <div className="label">
                    <code>{placement.placementId}</code>
                  </div>
                </td>
                <td>{app.name}</td>
                <td>{placement.gigTypes.map(labelOf).join(", ")}</td>
                <td>
                  <PlacementStatePill placement={placement} />
                </td>
                <td>{s ? formatCount(s.requests) : "—"}</td>
                <td>{s ? percentOf(s.filled, s.requests) : "—"}</td>
                <td>{s ? formatCount(s.served) : "—"}</td>
                <td>{s ? formatCount(s.verified) : "—"}</td>
                <td>{s?.earnedPaise !== undefined ? formatPaise(s.earnedPaise) : "—"}</td>
                <td>
                  <PlacementPauseForm placement={placement} from="placements" />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
