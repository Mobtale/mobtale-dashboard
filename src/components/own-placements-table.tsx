import type { AdminPlacement } from "@/lib/api/types/admin-placement";
import { formatDateTime } from "@/lib/format/format-date-time";
import { labelOf } from "@/lib/publisher/label-of";
import { PlacementPauseForm } from "./placement-pause-form";
import { PlacementStatePill } from "./placement-state-pill";

export function OwnPlacementsTable({ placements }: { placements: AdminPlacement[] }) {
  if (placements.length === 0) return <p className="label">No placements yet. Add one below.</p>;
  return (
    <table>
      <thead>
        <tr>
          <th>Placement</th>
          <th>Gig types</th>
          <th>Status</th>
          <th>Added</th>
          <th />
        </tr>
      </thead>
      <tbody>
        {placements.map((placement) => (
          <tr key={placement.placementId}>
            <td>
              <strong>{placement.name}</strong>
              <div className="label">
                <code>{placement.placementId}</code>
              </div>
            </td>
            <td>{placement.gigTypes.map(labelOf).join(", ")}</td>
            <td>
              <PlacementStatePill placement={placement} />
            </td>
            <td>{formatDateTime(placement.createdAt)}</td>
            <td>
              <PlacementPauseForm placement={placement} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
