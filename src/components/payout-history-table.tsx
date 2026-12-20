import type { PayoutRecord } from "@/lib/api/types/payout-record";
import { formatDateTime } from "@/lib/format/format-date-time";
import { formatPaise } from "@/lib/format/format-paise";

export function PayoutHistoryTable({ payouts }: { payouts: PayoutRecord[] }) {
  if (payouts.length === 0) return <p className="label">No payouts recorded yet.</p>;
  return (
    <table>
      <thead>
        <tr>
          <th>Recorded</th>
          <th>Amount</th>
          <th>Transfer reference</th>
        </tr>
      </thead>
      <tbody>
        {payouts.map((payout) => (
          <tr key={payout.payoutId}>
            <td>{formatDateTime(payout.createdAt)}</td>
            <td>{formatPaise(payout.amountPaise)}</td>
            <td>
              <code>{payout.payoutRef}</code>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
