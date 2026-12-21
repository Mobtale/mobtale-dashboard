import type { PublisherRedemption } from "@/lib/api/types/publisher-redemption";
import { formatCount } from "@/lib/format/format-count";
import { formatDateTime } from "@/lib/format/format-date-time";
import { formatPaise } from "@/lib/format/format-paise";
import { labelOf } from "@/lib/publisher/label-of";
import { redemptionStatusTone } from "@/lib/publisher/redemption-status-tone";
import { StatusPill } from "./status-pill";

export function RedemptionsTable({ redemptions }: { redemptions: PublisherRedemption[] }) {
  if (redemptions.length === 0) return <p className="label">No credits redeemed here.</p>;
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Order</th>
            <th>Reserved</th>
            <th>Decided</th>
            <th>Credits</th>
            <th>Worth</th>
            <th>Order total</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {redemptions.map((r) => (
            <tr key={r.redemptionId}>
              <td>
                <code>{r.orderRef}</code>
                <div className="label">{labelOf(r.environment)}</div>
              </td>
              <td>{formatDateTime(r.createdAt)}</td>
              <td>{r.decidedAt ? formatDateTime(r.decidedAt) : "—"}</td>
              <td>{formatCount(r.amountCredits)}</td>
              <td>{formatPaise(r.amountPaise)}</td>
              <td>{r.orderTotalPaise === undefined ? "—" : formatPaise(r.orderTotalPaise)}</td>
              <td>
                <StatusPill text={labelOf(r.status)} tone={redemptionStatusTone(r.status)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
