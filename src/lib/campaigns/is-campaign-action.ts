import type { CampaignAction } from "./campaign-action";

const campaignActions: readonly string[] = ["approve", "pause", "resume", "end"] satisfies CampaignAction[];

export function isCampaignAction(value: unknown): value is CampaignAction {
  return typeof value === "string" && campaignActions.includes(value);
}
