import { changeCampaignStatusFromForm } from "@/app/(dashboard)/admin/actions/change-campaign-status-from-form";
import type { CampaignAction } from "@/lib/campaigns/campaign-action";
import { ConfirmField } from "./confirm-field";

const actionLabels: Record<CampaignAction, string> = {
  approve: "Approve",
  pause: "Pause",
  resume: "Resume",
  end: "End and refund",
};

export function CampaignStatusActions({ campaignId, actions }: { campaignId: string; actions: CampaignAction[] }) {
  if (actions.length === 0) return null;
  return (
    <form action={changeCampaignStatusFromForm} className="card form">
      <h2>Status</h2>
      <input type="hidden" name="campaignId" value={campaignId} />
      <ConfirmField text="I've checked this campaign. Ending is final and gives what's left of the budget back to the brand." />
      <div className="actions">
        {actions.map((action) => (
          <button
            key={action}
            type="submit"
            name="action"
            value={action}
            {...(action === "end" ? { className: "danger-button" } : {})}
          >
            {actionLabels[action]}
          </button>
        ))}
      </div>
    </form>
  );
}
