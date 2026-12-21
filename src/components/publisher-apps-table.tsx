import type { DashboardApp } from "@/lib/api/types/dashboard-app";
import type { IntegrationStatusList } from "@/lib/api/types/integration-status-list";
import Link from "next/link";
import { formatDateTime } from "@/lib/format/format-date-time";
import { integrationState } from "@/lib/publisher/integration-state";
import { labelOf } from "@/lib/publisher/label-of";
import { StatusPill } from "./status-pill";

// The SDK column shows each environment's newest version, from the events it sent.
export function PublisherAppsTable({
  apps,
  integration,
}: {
  apps: DashboardApp[];
  integration: IntegrationStatusList | undefined;
}) {
  if (apps.length === 0) return <p className="label">No apps yet. Add your first one below.</p>;
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Application</th>
            <th>Platform</th>
            <th>SDK</th>
            <th>Placements</th>
            <th>Added</th>
            <th>Integration</th>
          </tr>
        </thead>
        <tbody>
          {apps.map((app) => {
            const statuses = integration?.items.filter((status) => status.appId === app.appId) ?? [];
            const newest = statuses.find((status) => status.recentEvents > 0) ?? statuses[0];
            const state = integration ? integrationState(newest, integration.recentWindowSeconds) : undefined;
            return (
              <tr key={app.appId}>
                <td>
                  <Link href={`/publisher/apps/${encodeURIComponent(app.appId)}`}>
                    <strong>{app.name}</strong>
                  </Link>
                  <div className="label">
                    <code>{app.appId}</code>
                  </div>
                </td>
                <td>{labelOf(app.platform)}</td>
                <td>
                  {statuses.length === 0
                    ? "—"
                    : statuses.map((status) => (
                        <div key={`${status.environment}-${status.platform}`}>
                          {status.sdkVersion} <span className="label">{status.environment}</span>
                        </div>
                      ))}
                </td>
                <td>{app.placements.length}</td>
                <td>{formatDateTime(app.createdAt)}</td>
                <td>{state ? <StatusPill text={state.text} tone={state.tone} /> : "—"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
