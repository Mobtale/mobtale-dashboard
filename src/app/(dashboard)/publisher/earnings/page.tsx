import { requirePathAccess } from "@/lib/auth/require-path-access";
import { StatCard } from "@/components/stat-card";
import { getDashboardEarnings } from "@/lib/api/get-dashboard-earnings";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { formatPaise } from "@/lib/format/format-paise";

export default async function EarningsPage() {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/publisher/earnings");
  const earnings = await getDashboardEarnings(token);

  return (
    <>
      <h1>Earnings</h1>
      <div className="cards">
        <StatCard label="Owed to you now" value={formatPaise(earnings.owedPaise)} />
        <StatCard label="Revenue share" value={formatPaise(earnings.revenueSharePaise)} />
        <StatCard label="Credits redeemed in your app" value={formatPaise(earnings.redeemedPaise)} />
        <StatCard label="Paid out so far" value={formatPaise(earnings.paidOutPaise)} />
      </div>
    </>
  );
}
