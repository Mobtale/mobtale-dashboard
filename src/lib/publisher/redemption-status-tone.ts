import type { RedemptionStatus } from "../api/types/redemption-status";

const tones: Record<RedemptionStatus, "good" | "warn" | "bad" | "neutral"> = {
  confirmed: "good",
  reserved: "warn",
  cancelled: "neutral",
  expired: "bad",
};

export function redemptionStatusTone(status: RedemptionStatus): "good" | "warn" | "bad" | "neutral" {
  return tones[status];
}
