import Link from "next/link";
import { PayoutHistoryTable } from "@/components/payout-history-table";
import { StatCard } from "@/components/stat-card";
import { getDashboardEarnings } from "@/lib/api/get-dashboard-earnings";
import { listDashboardPayouts } from "@/lib/api/list-dashboard-payouts";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { formatPaise } from "@/lib/format/format-paise";
import { readPayoutCursor } from "@/lib/payouts/read-payout-cursor";

export default async function EarningsPage({
  searchParams,
}: {
  searchParams: Promise<{ cursor?: string | string[] | undefined }>;
}) {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/publisher/earnings");
  const cursor = readPayoutCursor((await searchParams).cursor);
  const [earnings, payouts] = await Promise.all([getDashboardEarnings(token), listDashboardPayouts(token, cursor)]);

  return (
    <>
      <h1>Earnings</h1>
      <div className="cards">
        <StatCard label="Owed to you now" value={formatPaise(earnings.owedPaise)} />
        <StatCard label="Revenue share" value={formatPaise(earnings.revenueSharePaise)} />
        <StatCard label="Credits redeemed in your app" value={formatPaise(earnings.redeemedPaise)} />
        <StatCard label="Paid out so far" value={formatPaise(earnings.paidOutPaise)} />
      </div>
      <h2>Payouts</h2>
      <PayoutHistoryTable payouts={payouts.items} />
      <p>
        {cursor ? <Link href="/publisher/earnings">Newest payouts</Link> : null}
        {cursor && payouts.nextCursor ? " · " : null}
        {payouts.nextCursor ? (
          <Link href={`/publisher/earnings?cursor=${encodeURIComponent(payouts.nextCursor)}`}>Older payouts</Link>
        ) : null}
      </p>
    </>
  );
}
