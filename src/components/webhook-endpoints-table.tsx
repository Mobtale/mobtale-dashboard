import type { WebhookEndpoint } from "@/lib/api/types/webhook-endpoint";
import { formatDateTime } from "@/lib/format/format-date-time";

export function WebhookEndpointsTable({ endpoints }: { endpoints: WebhookEndpoint[] }) {
  if (endpoints.length === 0) return <p className="label">No webhook endpoint is set yet.</p>;
  return (
    <table>
      <thead>
        <tr>
          <th>Environment</th>
          <th>Address</th>
          <th>Set</th>
        </tr>
      </thead>
      <tbody>
        {endpoints.map((endpoint) => (
          <tr key={endpoint.endpointId}>
            <td>{endpoint.environment}</td>
            <td>
              <code>{endpoint.url}</code>
            </td>
            <td>{formatDateTime(endpoint.createdAt)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
