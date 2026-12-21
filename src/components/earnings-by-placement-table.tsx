import type { EarningsReport } from "@/lib/api/types/earnings-report";
import { formatCount } from "@/lib/format/format-count";
import { formatPaise } from "@/lib/format/format-paise";

export function EarningsByPlacementTable({ report }: { report: EarningsReport }) {
  if (report.placements.length === 0) return <p className="label">No verified engagements in this range.</p>;
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Placement</th>
            <th>Application</th>
            <th>Verified</th>
            <th>Your earnings</th>
            <th>Reversed</th>
            <th>Taken back</th>
          </tr>
        </thead>
        <tbody>
          {report.placements.map((placement) => (
            <tr key={`${placement.appId}-${placement.placementId}`}>
              <td>{placement.placementName || placement.placementId}</td>
              <td>{placement.appName || placement.appId}</td>
              <td>{formatCount(placement.verified)}</td>
              <td>{formatPaise(placement.earnedPaise)}</td>
              <td>{formatCount(placement.reversed)}</td>
              <td>{formatPaise(placement.reversedPaise)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
