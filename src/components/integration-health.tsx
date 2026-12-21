import type { DashboardApp } from "@/lib/api/types/dashboard-app";
import type { IntegrationStatusList } from "@/lib/api/types/integration-status-list";
import { formatDateTime } from "@/lib/format/format-date-time";
import { formatCount } from "@/lib/format/format-count";
import { integrationState } from "@/lib/publisher/integration-state";
import { labelOf } from "@/lib/publisher/label-of";
import { StatusPill } from "./status-pill";

// One line per app, environment and platform the SDK has been heard from, and
// a line for each app it has never been heard from.
export function IntegrationHealth({ apps, integration }: { apps: DashboardApp[]; integration: IntegrationStatusList }) {
  const silentApps = apps.filter((app) => !integration.items.some((status) => status.appId === app.appId));
  const placements = apps.reduce((total, app) => total + app.placements.length, 0);
  return (
    <div className="rows">
      <div className="row-item">
        <span>Apps and placements</span>
        <strong>
          {apps.length} apps · {placements} placements
        </strong>
      </div>
      {integration.items.map((status) => {
        const state = integrationState(status, integration.recentWindowSeconds);
        return (
          <div className="row-item" key={`${status.appId}-${status.environment}-${status.platform}`}>
            <span>
              <strong>{status.appName}</strong>{" "}
              <span className="label">
                {labelOf(status.environment)} · {status.platform} · SDK {status.sdkVersion}
              </span>
              <div className="label">
                Last event {formatDateTime(status.lastEventAt)} · {formatCount(status.recentEvents)} recent
              </div>
            </span>
            <StatusPill text={state.text} tone={state.tone} />
          </div>
        );
      })}
      {silentApps.map((app) => {
        const state = integrationState(undefined, integration.recentWindowSeconds);
        return (
          <div className="row-item" key={app.appId}>
            <span>
              <strong>{app.name}</strong> <span className="label">{app.platform}</span>
            </span>
            <StatusPill text={state.text} tone={state.tone} />
          </div>
        );
      })}
    </div>
  );
}
