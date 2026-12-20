import type { CampaignPerformance } from "@/lib/api/types/campaign-performance";
import { formatPaise } from "@/lib/format/format-paise";
import { nameOrId } from "@/lib/format/name-or-id";

export function PerformanceTable({ report }: { report: CampaignPerformance }) {
  if (report.rows.length === 0) return <p className="label">No campaign activity in these dates.</p>;
  const showsMoney = report.totals.spentPaise !== undefined;
  return (
    <table>
      <thead>
        <tr>
          <th>Day</th>
          <th>Campaign</th>
          <th>App</th>
          <th>Environment</th>
          <th>Served</th>
          <th>Impressions</th>
          <th>Started</th>
          <th>Verified</th>
          <th>Reversed</th>
          {showsMoney && <th>Spent</th>}
          {showsMoney && <th>Cost per verified</th>}
        </tr>
      </thead>
      <tbody>
        {report.rows.map((row) => (
          <tr key={`${row.day}/${row.campaignId}/${row.appId}/${row.environment}`}>
            <td>{row.day}</td>
            <td title={row.campaignId}>{nameOrId(row.campaignName, row.campaignId)}</td>
            <td title={row.appId}>{nameOrId(row.appName, row.appId)}</td>
            <td>{row.environment}</td>
            <td>{row.served}</td>
            <td>{row.impressions}</td>
            <td>{row.starts}</td>
            <td>{row.verified}</td>
            <td>{row.reversed}</td>
            {showsMoney && <td>{row.spentPaise !== undefined ? formatPaise(row.spentPaise) : ""}</td>}
            {showsMoney && <td>{row.cpvePaise !== undefined ? formatPaise(row.cpvePaise) : "None verified"}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
