import type { EarningsReport } from "@/lib/api/types/earnings-report";
import { formatCount } from "@/lib/format/format-count";
import { formatDay } from "@/lib/format/format-day";
import { formatPaise } from "@/lib/format/format-paise";

export function EarningsBreakdownTable({ report }: { report: EarningsReport }) {
  if (report.rows.length === 0) return <p className="label">No verified engagements in this range.</p>;
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Day</th>
            <th>Placement</th>
            <th>Campaign</th>
            <th>Verified</th>
            <th>Your earnings</th>
            <th>Reversed</th>
            <th>Taken back</th>
          </tr>
        </thead>
        <tbody>
          {report.rows.map((row) => (
            <tr key={`${row.day}-${row.appId}-${row.placementId}-${row.environment}-${row.campaignId}`}>
              <td>{formatDay(row.day)}</td>
              <td>
                {row.placementName || row.placementId}
                <div className="label">
                  {row.appName || row.appId} · {row.environment}
                </div>
              </td>
              <td>
                {row.campaignName || row.campaignId}
                <div className="label">{row.brandName}</div>
              </td>
              <td>{formatCount(row.verified)}</td>
              <td>{formatPaise(row.earnedPaise)}</td>
              <td>{formatCount(row.reversed)}</td>
              <td>{formatPaise(row.reversedPaise)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
