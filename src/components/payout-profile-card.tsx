import type { MaskedPayoutProfile } from "@/lib/api/types/masked-payout-profile";
import { formatDateTime } from "@/lib/format/format-date-time";
import { DetailRows } from "./detail-rows";

export function PayoutProfileCard({ profile }: { profile: MaskedPayoutProfile }) {
  const rows: [string, string][] = [
    ["Legal name", profile.accountHolderName],
    ["Registered address", profile.registeredAddress],
    ["Bank account", `•••• ${profile.accountNumberLast4}`],
    ["IFSC", profile.ifsc],
    ["PAN", `•••••• ${profile.panLast4}`],
    ["GSTIN", profile.gstinLast4 ? `•••••••••• ${profile.gstinLast4}` : "Not given"],
  ];
  return (
    <section className="card panel">
      <h2>Payment profile</h2>
      <DetailRows rows={rows} />
      <p className="label">
        Last changed by {profile.updatedByName || "a former teammate"} on {formatDateTime(profile.updatedAt)}. Numbers
        are stored encrypted and never shown in full here.
      </p>
    </section>
  );
}
