import { requirePathAccess } from "@/lib/auth/require-path-access";
import { listDashboardCampaigns } from "@/lib/api/list-dashboard-campaigns";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { campaignStatusLabel } from "@/lib/campaigns/campaign-status-label";
import { formatPaise } from "@/lib/format/format-paise";

export default async function CampaignsPage() {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/brand/campaigns");
  const page = await listDashboardCampaigns(token);

  return (
    <>
      <h1>Campaigns</h1>
      {page.items.length === 0 ? (
        <p className="label">No campaigns yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Status</th>
              <th>Serving now</th>
              <th>Price per view</th>
              <th>Budget left</th>
              <th>Spent today</th>
            </tr>
          </thead>
          <tbody>
            {page.items.map((campaign) => (
              <tr key={campaign.campaignId}>
                <td>{campaign.name}</td>
                <td>{campaignStatusLabel(campaign)}</td>
                <td>{campaign.servingNow ? "Yes" : "No"}</td>
                <td>{formatPaise(campaign.pricePaise)}</td>
                <td>{formatPaise(campaign.budgetPaise)}</td>
                <td>{formatPaise(campaign.spentTodayPaise)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
