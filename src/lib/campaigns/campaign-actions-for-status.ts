import type { CampaignStatus } from "../api/types/campaign-status";
import type { CampaignAction } from "./campaign-action";

const actionsByStatus: Record<CampaignStatus, CampaignAction[]> = {
  draft: ["approve", "end"],
  active: ["pause", "end"],
  paused: ["resume", "end"],
  ended: [],
};

export function campaignActionsForStatus(status: CampaignStatus): CampaignAction[] {
  return actionsByStatus[status];
}
