import type { EventSummaries } from "@/lib/api/types/event-summaries";
import { nameOrId } from "@/lib/format/name-or-id";

export function EventSummariesTable({ summaries }: { summaries: EventSummaries }) {
  if (summaries.rows.length === 0) return <p className="label">No SDK events in these dates.</p>;
  return (
    <table>
      <thead>
        <tr>
          <th>Day</th>
          <th>Event</th>
          <th>Campaign</th>
          <th>App</th>
          <th>Environment</th>
          <th>Events</th>
          <th>Users that day</th>
          <th>Sessions that day</th>
        </tr>
      </thead>
      <tbody>
        {summaries.rows.map((row) => (
          <tr key={`${row.day}/${row.name}/${row.campaignId ?? ""}/${row.appId}/${row.environment}`}>
            <td>{row.day}</td>
            <td>{row.name}</td>
            <td title={row.campaignId}>{row.campaignId ? nameOrId(row.campaignName, row.campaignId) : ""}</td>
            <td title={row.appId}>{nameOrId(row.appName, row.appId)}</td>
            <td>{row.environment}</td>
            <td>{row.events}</td>
            <td>{row.users}</td>
            <td>{row.sessions}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
