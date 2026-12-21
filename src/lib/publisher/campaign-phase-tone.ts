import type { CampaignPhase } from "../api/types/campaign-phase";

const tones: Record<CampaignPhase, "good" | "warn" | "bad" | "neutral"> = {
  running: "good",
  upcoming: "warn",
  paused: "bad",
  ended: "neutral",
};

export function campaignPhaseTone(phase: CampaignPhase): "good" | "warn" | "bad" | "neutral" {
  return tones[phase];
}
